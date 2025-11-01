# Repository Automation Tools for GitHub

A comprehensive collection of **15 GitHub Actions** designed to automate common repository management tasks. This monorepo consolidates all tools in one place for easier discovery, installation, and maintenance.

## 🎯 Overview

Managing GitHub repositories involves many repetitive tasks: cleaning up merged branches, labeling pull requests, greeting contributors, enforcing commit standards, and more. This collection provides production-ready GitHub Actions that automate these workflows, helping teams focus on building features rather than managing processes.

Each tool is self-contained in its own directory with complete source code, documentation, and examples. You can use them individually or combine multiple actions to create comprehensive automation workflows.

## 📦 Included Tools

### Branch & PR Management

**[branch-cleanup-bot](./branch-cleanup-bot/)** - Automatically deletes merged branches and cleans up stale branches to keep your repository tidy. Supports protected branch patterns and dry-run mode.

**[auto-close-stale-prs](./auto-close-stale-prs/)** - Closes pull requests that have been inactive for a configurable period. Helps maintain a clean PR list and encourages timely reviews.

**[pr-size-labeler](./pr-size-labeler/)** - Automatically labels pull requests by size (XS, S, M, L, XL) based on lines changed. Helps reviewers quickly assess the scope of work.

**[pr-review-reminder](./pr-review-reminder/)** - Sends reminders to reviewers when pull requests are awaiting review. Configurable reminder intervals and notification methods.

### Code Quality & Standards

**[code-spell-checker](./code-spell-checker/)** - Checks code comments, strings, and documentation for spelling errors. Catches typos before they reach production.

**[commit-message-linter](./commit-message-linter/)** - Enforces conventional commit message standards in pull request titles and commit messages. Ensures consistent commit history.

**[license-compliance-checker](./license-compliance-checker/)** - Scans project dependencies for license compatibility issues. Helps maintain legal compliance and avoid licensing conflicts.

### Issue Management

**[duplicate-issue-detector](./duplicate-issue-detector/)** - Detects duplicate issues using text similarity analysis. Reduces noise and helps maintainers focus on unique problems.

**[auto-label-by-path](./auto-label-by-path/)** - Automatically labels pull requests based on which files were changed. Useful for routing reviews to the right team members.

**[issue-to-project-board](./issue-to-project-board/)** - Automatically moves issues to the appropriate project board based on labels or other criteria. Streamlines project management.

### Team & Contributor Experience

**[first-time-contributor-greeter](./first-time-contributor-greeter/)** - Welcomes first-time contributors with a friendly message. Helps create a welcoming community atmosphere.

**[auto-assign-reviewer](./auto-assign-reviewer/)** - Intelligently assigns reviewers based on file ownership, past contributions, and team structure. Ensures the right people review each PR.

### Release & Documentation

**[release-notes-generator](./release-notes-generator/)** - Generates beautiful, structured release notes from pull requests between tags. Automates changelog creation.

**[changelog-bot](./changelog-bot/)** - Automatically generates and updates a `CHANGELOG.md` file from merged pull requests. Keeps documentation in sync with releases.

**[dependency-update-summarizer](./dependency-update-summarizer/)** - Summarizes dependency updates in a human-readable format. Makes it easier to understand what changed in dependency PRs.

## 🚀 Quick Start

Each action can be referenced individually in your workflows using the following pattern:

```yaml
- uses: rkneela0912/repo-automation-tools-for-github-repos/<tool-name>@main
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    # Additional tool-specific parameters
```

### Example: Auto-delete Merged Branches

```yaml
name: Branch Cleanup
on:
  pull_request:
    types: [closed]

jobs:
  cleanup:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: rkneela0912/repo-automation-tools-for-github-repos/branch-cleanup-bot@main
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

### Example: Label PRs by Size

```yaml
name: PR Labeling
on:
  pull_request:
    types: [opened, synchronize]

jobs:
  label:
    runs-on: ubuntu-latest
    permissions:
      pull-requests: write
    steps:
      - uses: rkneela0912/repo-automation-tools-for-github-repos/pr-size-labeler@main
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

### Example: Combined Workflow

```yaml
name: Repository Automation
on:
  pull_request:
    types: [opened, synchronize, closed]
  issues:
    types: [opened]

jobs:
  automation:
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
      issues: write
    steps:
      # Label PRs by size
      - uses: rkneela0912/repo-automation-tools-for-github-repos/pr-size-labeler@main
        if: github.event_name == 'pull_request'
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
      
      # Auto-assign reviewers
      - uses: rkneela0912/repo-automation-tools-for-github-repos/auto-assign-reviewer@main
        if: github.event_name == 'pull_request' && github.event.action == 'opened'
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
      
      # Clean up merged branches
      - uses: rkneela0912/repo-automation-tools-for-github-repos/branch-cleanup-bot@main
        if: github.event_name == 'pull_request' && github.event.action == 'closed'
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
      
      # Greet first-time contributors
      - uses: rkneela0912/repo-automation-tools-for-github-repos/first-time-contributor-greeter@main
        if: github.event_name == 'pull_request' && github.event.action == 'opened'
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

## 📂 Repository Structure

```
repo-automation-tools-for-github-repos/
├── README.md                           # This file
├── auto-assign-reviewer/               # Intelligent reviewer assignment
├── auto-close-stale-prs/              # Close inactive pull requests
├── auto-label-by-path/                # Label PRs by changed files
├── branch-cleanup-bot/                # Delete merged and stale branches
├── changelog-bot/                     # Auto-generate CHANGELOG.md
├── code-spell-checker/                # Check spelling in code
├── commit-message-linter/             # Enforce commit standards
├── dependency-update-summarizer/      # Summarize dependency changes
├── duplicate-issue-detector/          # Find duplicate issues
├── first-time-contributor-greeter/    # Welcome new contributors
├── issue-to-project-board/            # Auto-move issues to boards
├── license-compliance-checker/        # Check dependency licenses
├── pr-review-reminder/                # Remind reviewers
├── pr-size-labeler/                   # Label PRs by size
└── release-notes-generator/           # Generate release notes
```

Each directory contains:
- `README.md` - Detailed documentation and usage examples
- `action.yml` - GitHub Action configuration
- `src/` or `dist/` - Source code and compiled assets
- `package.json` - Dependencies (for Node.js actions)
- `LICENSE` - License information
- Additional tool-specific files

## 🔧 Configuration

Each tool has its own configuration options. Refer to the individual README files in each directory for detailed documentation:

| Tool | Key Configuration |
|------|-------------------|
| [branch-cleanup-bot](./branch-cleanup-bot/) | Protected branches, stale days, dry-run mode |
| [auto-close-stale-prs](./auto-close-stale-prs/) | Days until stale, close message |
| [pr-size-labeler](./pr-size-labeler/) | Size thresholds (XS/S/M/L/XL) |
| [auto-assign-reviewer](./auto-assign-reviewer/) | Reviewer teams, assignment rules |
| [commit-message-linter](./commit-message-linter/) | Commit format patterns |
| [code-spell-checker](./code-spell-checker/) | Custom dictionary, ignored files |
| [license-compliance-checker](./license-compliance-checker/) | Allowed/blocked licenses |
| [duplicate-issue-detector](./duplicate-issue-detector/) | Similarity threshold |
| [first-time-contributor-greeter](./first-time-contributor-greeter/) | Welcome message template |
| [pr-review-reminder](./pr-review-reminder/) | Reminder interval, notification method |

## 🎓 Best Practices

### Start Small
Begin with one or two actions that address your most pressing needs. Once comfortable, gradually add more automation.

### Test in Dry-Run Mode
Many actions support dry-run mode. Use this to verify behavior before enabling full automation.

### Customize for Your Team
Each action is configurable. Adjust settings to match your team's workflow and preferences.

### Monitor and Iterate
Review action logs regularly. Adjust configurations based on what works well and what needs improvement.

### Combine Actions Thoughtfully
Multiple actions can work together, but be mindful of permissions and potential conflicts.

## 🛠️ Development

### Building Actions

Most actions are built with Node.js and use `@vercel/ncc` to compile into distributable bundles:

```bash
cd <action-directory>
npm install
npm run build
```

### Testing Locally

Create a test repository and add workflows that reference your local changes. Use `act` for local workflow testing:

```bash
act pull_request -j <job-name>
```

### Contributing

Contributions are welcome! To contribute:

1. **Fork this repository** and create a feature branch
2. **Make your changes** in the appropriate tool directory
3. **Test thoroughly** with example workflows
4. **Update documentation** in the tool's README
5. **Submit a pull request** with a clear description

See individual tool directories for tool-specific contribution guidelines.

## 📋 Requirements

### Permissions

Different actions require different permissions. Common requirements:

```yaml
permissions:
  contents: write        # For branch operations, file updates
  pull-requests: write   # For PR labeling, comments
  issues: write          # For issue operations
```

Always use the principle of least privilege - only grant permissions actually needed.

### GitHub Token

All actions require a GitHub token for API access:

```yaml
with:
  github_token: ${{ secrets.GITHUB_TOKEN }}
```

The default `GITHUB_TOKEN` works for most cases. For cross-repository operations, you may need a personal access token.

## 🔍 Troubleshooting

### Action Not Running

1. Check workflow trigger conditions (`on:` section)
2. Verify permissions are correctly set
3. Review action logs in the Actions tab
4. Ensure the action path is correct

### Permission Errors

Add required permissions to your workflow:

```yaml
permissions:
  contents: write
  pull-requests: write
  issues: write
```

### Rate Limiting

GitHub API has rate limits. For high-traffic repositories:
- Use conditional execution (`if:` clauses)
- Batch operations when possible
- Consider using a personal access token with higher limits

### Debug Mode

Enable debug logging for detailed output:

```yaml
env:
  ACTIONS_STEP_DEBUG: true
```

## 📄 License

This monorepo is provided under the **MIT License**. Each included tool retains its original license (typically MIT). Check individual tool directories for specific license information.

## 🤝 Support

- **Issues**: [Open an issue](https://github.com/rkneela0912/repo-automation-tools-for-github-repos/issues) for bugs or feature requests
- **Discussions**: Use GitHub Discussions for questions and community support
- **Documentation**: Each tool has detailed documentation in its README

## ⭐ Acknowledgments

These tools were originally developed as separate repositories and have been consolidated here for easier management and discovery. Thanks to all contributors who helped build and improve these automation tools.

## 🎉 Getting Started Checklist

- [ ] Browse the tool list and identify actions that fit your needs
- [ ] Read the README for each tool you want to use
- [ ] Create a workflow file in `.github/workflows/`
- [ ] Configure the action with appropriate parameters
- [ ] Test in a non-production branch first
- [ ] Monitor the Actions tab for results
- [ ] Iterate and refine based on results
- [ ] Star this repo if you find it helpful! ⭐

---

**Made with ❤️ by [rkneela0912](https://github.com/rkneela0912)**

*Automate the boring stuff, focus on building great software!* 🚀

