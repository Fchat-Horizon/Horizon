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
  const noMilestone = [];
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

    if (NEEDS_MILESTONE.includes(item.status?.name) && !content.milestone) {
      noMilestone.push(`#${content.number} (${item.status.name})`);
    }
  }

  if (noMilestone.length) {
    core.warning(
      `Planned or later with no milestone: ${noMilestone.join(', ')}`
    );
  }
  await core.summary
    .addHeading('Board sweep')
    .addRaw(
      `Removed "${TRIAGE_LABEL}" from: ${untriaged.map(n => `#${n}`).join(', ') || 'none'}`,
      true
    )
    .addBreak()
    .addRaw(
      `Planned or later with no milestone: ${noMilestone.join(', ') || 'none'}`,
      true
    )
    .write();
}

module.exports = { sweep };
