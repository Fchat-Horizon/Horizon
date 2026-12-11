'use strict';

const PROJECT_OWNER = 'Fchat-Horizon';

const STATUS_FIELD = 'Status';
const STATUS_ORDER = [
  'Backlog',
  'Triage',
  'Planned',
  'In Progress',
  'Follow Up Before Release',
  'Done'
];
const IN_PROGRESS = 'In Progress';
const FOLLOW_UP = 'Follow Up Before Release';
const DONE = 'Done';

const PRIORITY_FIELD = 'Project Priority';
const PRIORITY_ORDER = ['Backburner', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
const HIGH = 'HIGH';

const ITEM_FIELDS = `
  id
  status: fieldValueByName(name: "${STATUS_FIELD}") {
    ... on ProjectV2ItemFieldSingleSelectValue { name }
  }
  priority: fieldValueByName(name: "${PRIORITY_FIELD}") {
    ... on ProjectV2ItemFieldSingleSelectValue { name }
  }
`;

const rank = (order, name) => order.indexOf(name);

const toCached = item => ({
  id: item.id,
  status: item.status?.name ?? null,
  priority: item.priority?.name ?? null
});

async function createBoard({ github, core, mutate, repoName }, projectNumber) {
  const { organization } = await github.graphql(
    `query ($owner: String!, $number: Int!) {
      organization(login: $owner) {
        projectV2(number: $number) {
          id
          title
          fields(first: 50) {
            nodes {
              ... on ProjectV2SingleSelectField { id name options { id name } }
            }
          }
        }
      }
    }`,
    { owner: PROJECT_OWNER, number: projectNumber }
  );
  const project = organization.projectV2;
  const findField = name => {
    const found = project.fields.nodes.find(f => f.name === name && f.options);
    if (!found) core.warning(`Board "${project.title}" has no "${name}" field`);
    return found;
  };
  core.info(`Using board "${project.title}" (#${projectNumber})`);

  const boardId = project.id;
  const statusField = findField(STATUS_FIELD);
  const priorityField = findField(PRIORITY_FIELD);
  const itemCache = new Map();

  async function boardItem(content, { add = true } = {}) {
    if (itemCache.has(content.id)) return itemCache.get(content.id);

    const { node } = await github.graphql(
      `query ($id: ID!) {
        node(id: $id) {
          ... on Issue { projectItems(first: 20, includeArchived: false) { nodes { project { id } ${ITEM_FIELDS} } } }
          ... on PullRequest { projectItems(first: 20, includeArchived: false) { nodes { project { id } ${ITEM_FIELDS} } } }
        }
      }`,
      { id: content.id }
    );
    let item = node.projectItems.nodes.find(i => i.project.id === boardId);

    if (!item && !add) return null;
    if (!item) {
      const added = await mutate(`#${content.number}: add to board`, () =>
        github.graphql(
          `mutation ($project: ID!, $content: ID!) {
            addProjectV2ItemById(input: { projectId: $project, contentId: $content }) {
              item { ${ITEM_FIELDS} }
            }
          }`,
          { project: boardId, content: content.id }
        )
      );
      item = added?.addProjectV2ItemById.item ?? { id: null };
    }

    const cached = toCached(item);
    itemCache.set(content.id, cached);
    return cached;
  }

  async function setField(content, item, field, name) {
    const option = field.options.find(o => o.name === name)?.id;
    if (!option) {
      core.warning(
        `Skipping #${content.number}: the board has no "${name}" option`
      );
      return false;
    }
    await mutate(`#${content.number}: set ${field.name} to ${name}`, () =>
      github.graphql(
        `mutation ($project: ID!, $item: ID!, $field: ID!, $option: String!) {
          updateProjectV2ItemFieldValue(input: {
            projectId: $project, itemId: $item, fieldId: $field,
            value: { singleSelectOptionId: $option }
          }) { projectV2Item { id } }
        }`,
        { project: boardId, item: item.id, field: field.id, option }
      )
    );
    return true;
  }

  // ! nothing comes back out of Done, and only mirror mode gets to go backwards
  async function setStatus(content, target, { mirror = false } = {}) {
    if (!statusField) return;
    const item = await boardItem(content);
    const current = item.status;
    if (current === target || current === DONE) return;

    const forward =
      rank(STATUS_ORDER, target) > rank(STATUS_ORDER, current ?? '');
    const sideways =
      mirror &&
      [IN_PROGRESS, FOLLOW_UP].includes(current) &&
      [IN_PROGRESS, FOLLOW_UP].includes(target);
    if (!forward && !sideways) return;

    if (await setField(content, item, statusField, target)) {
      item.status = target;
    }
  }

  async function raisePriority(content, target) {
    if (!priorityField) return;
    const item = await boardItem(content);
    if (
      rank(PRIORITY_ORDER, item.priority ?? '') >= rank(PRIORITY_ORDER, target)
    ) {
      return;
    }
    if (await setField(content, item, priorityField, target)) {
      item.priority = target;
    }
  }

  async function archive(item) {
    await mutate(`#${item.content.number}: archive`, () =>
      github.graphql(
        `mutation ($project: ID!, $item: ID!) {
          archiveProjectV2Item(input: { projectId: $project, itemId: $item }) { item { id } }
        }`,
        { project: boardId, item: item.id }
      )
    );
  }

  async function allItems() {
    const items = [];
    let cursor = null;
    do {
      const { node } = await github.graphql(
        `query ($project: ID!, $cursor: String) {
          node(id: $project) {
            ... on ProjectV2 {
              items(first: 100, after: $cursor) {
                pageInfo { hasNextPage endCursor }
                nodes {
                  ${ITEM_FIELDS}
                  content {
                    __typename
                    ... on Issue {
                      id number closed
                      repository { nameWithOwner }
                      milestone { number title }
                      labels(first: 50) { nodes { name } }
                    }
                    ... on PullRequest {
                      id number closed
                      repository { nameWithOwner }
                      milestone { number title }
                    }
                  }
                }
              }
            }
          }
        }`,
        { project: boardId, cursor }
      );
      items.push(...node.items.nodes);
      cursor = node.items.pageInfo.hasNextPage
        ? node.items.pageInfo.endCursor
        : null;
    } while (cursor);

    const ours = items.filter(
      item => item.content?.repository?.nameWithOwner === repoName
    );
    for (const item of ours) itemCache.set(item.content.id, toCached(item));
    return ours;
  }

  return {
    boardItem,
    setStatus,
    raisePriority,
    archive,
    allItems,
    forget: contentId => itemCache.delete(contentId)
  };
}

module.exports = { createBoard, IN_PROGRESS, FOLLOW_UP, DONE, HIGH };
