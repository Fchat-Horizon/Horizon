'use strict';

const createContext = require('./context');
const { createBoard } = require('./board');
const { wantsHighPriority, onIssueLabeled } = require('./priority');

const DEFAULT_PROJECT_NUMBER = 2;

module.exports = async ({ github, context, core }) => {
  const { eventName, payload } = context;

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
    default:
      core.notice(`Ignoring ${eventName} event`);
  }
};
