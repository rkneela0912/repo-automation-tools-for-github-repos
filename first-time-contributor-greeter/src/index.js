const core = require('@actions/core');
const github = require('@actions/github');

/**
 * Check if this is the user's first contribution to the repository
 */
async function isFirstTimeContributor(octokit, owner, repo, author, contributionType) {
  try {
    // Search for previous contributions by this author
    let query;
    
    if (contributionType === 'pr') {
      // Check for previous PRs (including closed ones)
      query = `repo:${owner}/${repo} is:pr author:${author}`;
    } else {
      // Check for previous issues (including closed ones)
      query = `repo:${owner}/${repo} is:issue author:${author}`;
    }
    
    const { data } = await octokit.rest.search.issuesAndPullRequests({
      q: query,
      per_page: 2 // We only need to know if there's more than 1
    });
    
    // If total count is 1, this is their first contribution
    // (the current PR/issue is included in the count)
    return data.total_count === 1;
    
  } catch (error) {
    core.warning(`Error checking contribution history: ${error.message}`);
    return false;
  }
}

/**
 * Post a welcome comment
 */
async function postWelcomeComment(octokit, owner, repo, issueNumber, message, author) {
  // Replace {{author}} placeholder with actual username
  const personalizedMessage = message.replace(/\{\{author\}\}/g, author);
  
  try {
    await octokit.rest.issues.createComment({
      owner,
      repo,
      issue_number: issueNumber,
      body: personalizedMessage
    });
    
    core.info(`✅ Posted welcome comment for @${author}`);
    return true;
  } catch (error) {
    core.error(`Failed to post comment: ${error.message}`);
    return false;
  }
}

/**
 * Add a label to the PR/issue
 */
async function addLabel(octokit, owner, repo, issueNumber, labelName) {
  if (!labelName) {
    return;
  }
  
  try {
    // First, check if the label exists in the repository
    try {
      await octokit.rest.issues.getLabel({
        owner,
        repo,
        name: labelName
      });
    } catch (error) {
      // Label doesn't exist, create it
      core.info(`Creating label: ${labelName}`);
      await octokit.rest.issues.createLabel({
        owner,
        repo,
        name: labelName,
        color: 'FFB6C1', // Light pink color
        description: 'First-time contributor'
      });
    }
    
    // Add the label
    await octokit.rest.issues.addLabels({
      owner,
      repo,
      issue_number: issueNumber,
      labels: [labelName]
    });
    
    core.info(`✅ Added label: ${labelName}`);
  } catch (error) {
    core.warning(`Failed to add label: ${error.message}`);
  }
}

/**
 * Main function
 */
async function run() {
  try {
    // Get inputs
    const token = core.getInput('github_token', { required: true });
    const prMessage = core.getInput('pr_message');
    const issueMessage = core.getInput('issue_message');
    const labelToAdd = core.getInput('add_label');
    
    // Get GitHub context
    const context = github.context;
    const { owner, repo } = context.repo;
    
    // Determine if this is a PR or issue
    const isPR = !!context.payload.pull_request;
    const isIssue = !!context.payload.issue && !isPR;
    
    if (!isPR && !isIssue) {
      core.warning('This action only works on pull_request or issues events');
      return;
    }
    
    const contributionType = isPR ? 'pr' : 'issue';
    const item = isPR ? context.payload.pull_request : context.payload.issue;
    const author = item.user.login;
    const number = item.number;
    
    core.info(`Checking if @${author} is a first-time contributor...`);
    
    // Initialize Octokit
    const octokit = github.getOctokit(token);
    
    // Check if this is a first-time contribution
    const isFirstTime = await isFirstTimeContributor(
      octokit,
      owner,
      repo,
      author,
      contributionType
    );
    
    if (isFirstTime) {
      core.info(`🎉 @${author} is a first-time ${contributionType} contributor!`);
      
      // Post welcome comment
      const message = isPR ? prMessage : issueMessage;
      await postWelcomeComment(octokit, owner, repo, number, message, author);
      
      // Add label if specified
      if (labelToAdd) {
        await addLabel(octokit, owner, repo, number, labelToAdd);
      }
      
      // Set outputs
      core.setOutput('is_first_time', 'true');
      core.setOutput('contribution_type', contributionType);
    } else {
      core.info(`@${author} has contributed before. No welcome message needed.`);
      core.setOutput('is_first_time', 'false');
      core.setOutput('contribution_type', contributionType);
    }
    
  } catch (error) {
    core.setFailed(`Action failed: ${error.message}`);
  }
}

run();

