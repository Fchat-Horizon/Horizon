'use strict';

const createContext = require('./context');
const { createBoard } = require('./board');
const { wantsHighPriority, onIssueLabeled } = require('./priority');
const { readPrEvent, onPullRequest } = require('./pull-requests');
const { onMilestoneClosed } = require('./milestones');
const { sweep } = require('./sweep');

const DEFAULT_PROJECT_NUMBER = 2;

module.exports = async ({ github, context, core }) => {
  const { eventName, payload } = context;

  const prEvent = eventName === 'workflow_run' ? readPrEvent() : null;
  // * body edits are the only edits that can change which issues a PR closes
  if (prEvent?.action === 'edited' && !prEvent.bodyChanged) return;
  if (eventName === 'issues' && !wantsHighPriority(payload)) return;

  const ctx = createContext({ github, context, core });
  if (ctx.dryRun) core.notice('Dry run: no changes will be made');
  const board = await createBoard(
    ctx,
    Number(process.env.PROJECT_NUMBER) || DEFAULT_PROJECT_NUMBER
  );

  switch (eventName) {
    case 'issues':
      return onIssueLabeled(ctx, board);
    case 'workflow_run':
      return onPullRequest(ctx, board, prEvent);
    case 'milestone':
      return onMilestoneClosed(ctx, board);
    case 'schedule':
    case 'workflow_dispatch':
      return sweep(ctx, board);
    default:
      core.notice(`Ignoring ${eventName} event`);
  }
};
