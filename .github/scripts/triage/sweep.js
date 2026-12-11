'use strict';

const { IN_PROGRESS, FOLLOW_UP, HIGH } = require('./board');
const { hasHighPriorityLabel } = require('./priority');
const {
  fetchPullRequest,
  linkedIssues,
  copyMilestone
} = require('./pull-requests');

const TRIAGE_LABEL = 'Needs Triage';
const NEEDS_MILESTONE = ['Planned', IN_PROGRESS, FOLLOW_UP];
const UNSORTED = [null, 'Backlog'];
const UNPLANNED = [...UNSORTED, 'Triage'];

const CHECKS = [
  {
    title: 'Planned or later with no milestone',
    test: (status, item) =>
      NEEDS_MILESTONE.includes(status) && !item.content.milestone
  },
  {
    title: 'Milestoned but still in Backlog or Triage',
    test: (status, item) =>
      UNPLANNED.includes(status) && !!item.content.milestone
  },
  {
    title: 'Has a priority but still in Backlog',
    test: (status, item) => UNSORTED.includes(status) && !!item.priority?.name
  }
];

async function sweep(ctx, board) {
  const { github, core, owner, repo } = ctx;
  const items = await board.allItems();

  const openPrs = await github.paginate(github.rest.pulls.list, {
    owner,
    repo,
    state: 'open',
    per_page: 100
  });
  for (const { number } of openPrs) {
    const pr = await fetchPullRequest(ctx, number);
    await copyMilestone(ctx, pr);

    // * the snapshot from the start of the sweep might be stale by now
    board.forget(pr.id);
    const status = (await board.boardItem(pr, { add: false }))?.status;
    if (![IN_PROGRESS, FOLLOW_UP].includes(status)) continue;
    for (const issue of linkedIssues(ctx, pr)) {
      await board.setStatus(issue, status);
    }
  }

  const untriaged = [];
  const flagged = CHECKS.map(check => ({ ...check, refs: [] }));
  for (const item of items) {
    const content = item.content;
    if (content.closed) continue;

    if (content.__typename === 'Issue') {
      const labels = content.labels.nodes;
      if (item.priority?.name && labels.some(l => l.name === TRIAGE_LABEL)) {
        await ctx.removeLabel(content.number, TRIAGE_LABEL);
        untriaged.push(content.number);
      }
      if (hasHighPriorityLabel(labels)) {
        await board.raisePriority(content, HIGH);
      }
    }

    const status = item.status?.name ?? null;
    for (const check of flagged) {
      if (check.test(status, item)) {
        check.refs.push(`#${content.number} (${status ?? 'No Status'})`);
      }
    }
  }

  const summary = core.summary
    .addHeading('Board sweep')
    .addRaw(
      `Removed "${TRIAGE_LABEL}" from: ${untriaged.map(n => `#${n}`).join(', ') || 'none'}`,
      true
    );
  for (const { title, refs } of flagged) {
    if (refs.length) core.warning(`${title}: ${refs.join(', ')}`);
    summary.addBreak().addRaw(`${title}: ${refs.join(', ') || 'none'}`, true);
  }
  await summary.write();
}

module.exports = { sweep };
