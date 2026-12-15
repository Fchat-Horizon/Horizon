'use strict';

const { HIGH } = require('./board');

const HIGH_PRIORITY_LABELS = ['blocks-release', 'Pre-release build'];

const hasHighPriorityLabel = labels =>
  labels.some(label => HIGH_PRIORITY_LABELS.includes(label.name));

const wantsHighPriority = ({ label, issue }) =>
  issue?.state === 'open' && hasHighPriorityLabel([label ?? {}]);

async function onIssueLabeled({ payload }, board) {
  const { issue } = payload;
  await board.raisePriority({ id: issue.node_id, number: issue.number }, HIGH);
}

module.exports = { hasHighPriorityLabel, wantsHighPriority, onIssueLabeled };
