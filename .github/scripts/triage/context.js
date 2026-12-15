'use strict';

module.exports = function createContext({ github, context, core }) {
  const { owner, repo } = context.repo;
  const dryRun = process.env.DRY_RUN === 'true';

  async function mutate(description, run) {
    if (dryRun) {
      core.info(`[dry run] ${description}`);
      return null;
    }
    core.info(description);
    return run();
  }

  async function setMilestone(number, milestone) {
    await mutate(`#${number}: set milestone to ${milestone.title}`, () =>
      github.rest.issues.update({
        owner,
        repo,
        issue_number: number,
        milestone: milestone.number
      })
    );
  }

  async function removeLabel(number, label) {
    await mutate(`#${number}: remove label "${label}"`, () =>
      github.rest.issues
        .removeLabel({ owner, repo, issue_number: number, name: label })
        .catch(err => {
          if (err.status !== 404) throw err;
        })
    );
  }

  return {
    github,
    core,
    payload: context.payload,
    owner,
    repo,
    repoName: `${owner}/${repo}`,
    dryRun,
    mutate,
    setMilestone,
    removeLabel
  };
};
