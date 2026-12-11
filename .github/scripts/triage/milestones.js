'use strict';

const { DONE } = require('./board');
const { compareVersions, parseVersion } = require('./versions');

async function onMilestoneClosed(ctx, board) {
  const { github, core, owner, repo, payload } = ctx;
  const closed = payload.milestone;
  const closedVersion = parseVersion(closed.title);
  if (!closedVersion) {
    core.notice(`Skipping "${closed.title}": not a release milestone`);
    return;
  }

  const open = await github.paginate(github.rest.issues.listMilestones, {
    owner,
    repo,
    state: 'open',
    per_page: 100
  });
  const next = open
    .map(m => ({ milestone: m, version: parseVersion(m.title) }))
    .filter(m => m.version && compareVersions(m.version, closedVersion) > 0)
    .sort((a, b) => compareVersions(a.version, b.version))[0]?.milestone;

  if (next)
    core.info(`Moving unfinished items from ${closed.title} to ${next.title}`);
  else
    core.warning(
      `No open milestone after ${closed.title}, so unfinished items keep their milestone`
    );

  const archived = [];
  const moved = [];
  const skipped = [];
  const seen = new Set();

  for (const item of await board.allItems()) {
    const content = item.content;
    if (content.milestone?.number !== closed.number) continue;
    seen.add(content.number);

    if (item.status?.name === DONE) {
      await board.archive(item);
      archived.push(content.number);
    } else if (!content.closed && next) {
      await ctx.setMilestone(content.number, next);
      moved.push(content.number);
    } else {
      skipped.push(content.number);
    }
  }

  // * open stuff in the milestone that never made it onto the board
  if (next) {
    const stragglers = await github.paginate(github.rest.issues.listForRepo, {
      owner,
      repo,
      milestone: closed.number,
      state: 'open',
      per_page: 100
    });
    for (const issue of stragglers) {
      if (seen.has(issue.number)) continue;
      await ctx.setMilestone(issue.number, next);
      moved.push(issue.number);
    }
  }

  const list = numbers => numbers.map(n => `#${n}`).join(', ') || 'none';
  await core.summary
    .addHeading(`Milestone ${closed.title} closed`)
    .addRaw(`Archived: ${list(archived)}`, true)
    .addBreak()
    .addRaw(`Moved to ${next?.title ?? '(nowhere)'}: ${list(moved)}`, true)
    .addBreak()
    .addRaw(
      `Skipped (closed before reaching Done, or no later milestone): ${list(skipped)}`,
      true
    )
    .write();
}

module.exports = { onMilestoneClosed };
