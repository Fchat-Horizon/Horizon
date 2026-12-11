'use strict';

const fs = require('fs');
const { IN_PROGRESS, FOLLOW_UP } = require('./board');
const { compareVersions, parseVersion } = require('./versions');

const NEW_PR_LABELS = ['Needs testing', 'Needs code review'];
const PR_ACTIONS = [
  'opened',
  'reopened',
  'edited',
  'ready_for_review',
  'converted_to_draft'
];

// ! a fork PR can put whatever it wants in here, don't trust any of it
function readPrEvent() {
  const raw = JSON.parse(fs.readFileSync(process.env.PR_EVENT_FILE, 'utf8'));
  const number = Number(raw.number);
  if (!Number.isInteger(number) || number <= 0) {
    throw new Error(`Invalid PR number in event file: ${raw.number}`);
  }
  if (!PR_ACTIONS.includes(raw.action)) {
    throw new Error(`Unexpected PR action in event file: ${raw.action}`);
  }
  return {
    number,
    action: raw.action,
    bodyChanged: raw.body_changed === true
  };
}

async function fetchPullRequest({ github, owner, repo }, number) {
  const { repository } = await github.graphql(
    `query ($owner: String!, $repo: String!, $number: Int!) {
      repository(owner: $owner, name: $repo) {
        pullRequest(number: $number) {
          id number isDraft state headRefName
          headRepository { nameWithOwner }
          milestone { number title }
          closingIssuesReferences(first: 25) {
            nodes { id number state milestone { number title state } repository { nameWithOwner } }
          }
        }
      }
    }`,
    { owner, repo, number }
  );
  return repository.pullRequest;
}

const linkedIssues = ({ repoName }, pr) =>
  pr.closingIssuesReferences.nodes.filter(
    issue =>
      issue.repository.nameWithOwner === repoName && issue.state === 'OPEN'
  );

async function copyMilestone(ctx, pr) {
  if (pr.milestone) return;
  const milestones = [
    ...new Map(
      linkedIssues(ctx, pr)
        .filter(issue => issue.milestone?.state === 'OPEN')
        .map(issue => [issue.milestone.number, issue.milestone])
    ).values()
  ];
  if (!milestones.length) return;

  // * linked issues disagree, the earliest release wins
  milestones.sort((a, b) =>
    compareVersions(
      parseVersion(a.title) ?? [Infinity],
      parseVersion(b.title) ?? [Infinity]
    )
  );
  if (milestones.length > 1) {
    ctx.core.notice(
      `#${pr.number} closes issues in ${milestones.map(m => m.title).join(', ')}, using the earliest (${milestones[0].title})`
    );
  }
  await ctx.setMilestone(pr.number, milestones[0]);
}

async function hasOtherReadyPr({ github }, issue, prNumber) {
  const { node } = await github.graphql(
    `query ($id: ID!) {
      node(id: $id) {
        ... on Issue {
          closedByPullRequestsReferences(first: 25, includeClosedPrs: false) {
            nodes { number isDraft }
          }
        }
      }
    }`,
    { id: issue.id }
  );
  return node.closedByPullRequestsReferences.nodes.some(
    other => other.number !== prNumber && !other.isDraft
  );
}

async function onPullRequest(ctx, board, { action, number }) {
  const { github, core, owner, repo, payload } = ctx;
  const pr = await fetchPullRequest(ctx, number);
  const run = payload.workflow_run;
  if (
    pr.headRefName !== run.head_branch ||
    pr.headRepository?.nameWithOwner !== run.head_repository?.full_name
  ) {
    core.warning(
      `Skipping #${number}: it doesn't match the branch that triggered this run`
    );
    return;
  }
  if (pr.state !== 'OPEN') return;

  if (action === 'opened') {
    await ctx.mutate(`#${number}: add labels ${NEW_PR_LABELS.join(', ')}`, () =>
      github.rest.issues.addLabels({
        owner,
        repo,
        issue_number: number,
        labels: NEW_PR_LABELS
      })
    );
  }

  await copyMilestone(ctx, pr);

  const issues = linkedIssues(ctx, pr);
  const prItem = await board.boardItem(pr, { add: false });
  let target;
  let mirror = false;
  if (action === 'ready_for_review' || action === 'converted_to_draft') {
    // * go by the PR's real draft state, it might've been flipped again before this ran
    target = pr.isDraft ? IN_PROGRESS : FOLLOW_UP;
    mirror = true;
  } else {
    if (!issues.length) return;
    target = prItem?.status === FOLLOW_UP ? FOLLOW_UP : IN_PROGRESS;
  }

  if (prItem) await board.setStatus(pr, target, { mirror });
  for (const issue of issues) {
    if (
      mirror &&
      target === IN_PROGRESS &&
      (await hasOtherReadyPr(ctx, issue, pr.number))
    ) {
      continue;
    }
    await board.setStatus(issue, target, { mirror });
  }
}

module.exports = {
  readPrEvent,
  fetchPullRequest,
  linkedIssues,
  copyMilestone,
  onPullRequest
};
