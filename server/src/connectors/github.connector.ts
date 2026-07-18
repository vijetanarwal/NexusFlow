import { Octokit } from '@octokit/rest';
import { ConnectorExecutor } from './types';
import { getConnectionCredentials } from './getConnectionCredentials';

// Expects the Connection's `credentials` JSON to look like:
// { "token": "ghp_..." }
// config.repo must be in "owner/repo" format.
export const githubConnector: ConnectorExecutor = async (config) => {
  const { connectionId, repo, title, body } = config || {};

  if (!repo || !title) {
    return { success: false, message: 'github_issue action requires "repo" and "title"' };
  }

  const [owner, repoName] = String(repo).split('/');
  if (!owner || !repoName) {
    return { success: false, message: '"repo" must be in "owner/repo" format' };
  }

  const credentials = await getConnectionCredentials(connectionId, 'github');
  const octokit = new Octokit({ auth: credentials.token });

  const { data } = await octokit.issues.create({ owner, repo: repoName, title, body });

  return {
    success: true,
    message: `GitHub issue #${data.number} created on ${repo}`,
    data: { url: data.html_url, number: data.number },
  };
};