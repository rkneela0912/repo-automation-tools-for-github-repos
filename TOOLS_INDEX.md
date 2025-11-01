# Tools Index

Quick reference guide for all automation tools in this repository.

## By Category

### 🌿 Branch & PR Management

| Tool | Purpose | Key Features |
|------|---------|--------------|
| [branch-cleanup-bot](./branch-cleanup-bot/) | Delete merged and stale branches | Auto-delete on merge, stale cleanup, protected patterns, dry-run |
| [auto-close-stale-prs](./auto-close-stale-prs/) | Close inactive pull requests | Configurable timeout, custom messages, label-based exclusions |
| [pr-size-labeler](./pr-size-labeler/) | Label PRs by size | XS/S/M/L/XL labels, customizable thresholds, line count analysis |
| [pr-review-reminder](./pr-review-reminder/) | Remind reviewers of pending PRs | Scheduled reminders, configurable intervals, team notifications |

### 🔍 Code Quality & Standards

| Tool | Purpose | Key Features |
|------|---------|--------------|
| [code-spell-checker](./code-spell-checker/) | Check spelling in code | Comment/string checking, custom dictionary, ignore patterns |
| [commit-message-linter](./commit-message-linter/) | Enforce commit standards | Conventional commits, custom patterns, PR title validation |
| [license-compliance-checker](./license-compliance-checker/) | Check dependency licenses | License scanning, compatibility rules, violation reporting |

### 🎫 Issue Management

| Tool | Purpose | Key Features |
|------|---------|--------------|
| [duplicate-issue-detector](./duplicate-issue-detector/) | Find duplicate issues | Text similarity analysis, auto-labeling, threshold configuration |
| [auto-label-by-path](./auto-label-by-path/) | Label PRs by changed files | Path-based rules, pattern matching, automatic labeling |
| [issue-to-project-board](./issue-to-project-board/) | Move issues to boards | Label-based routing, automatic board assignment, project sync |

### 👥 Team & Contributors

| Tool | Purpose | Key Features |
|------|---------|--------------|
| [first-time-contributor-greeter](./first-time-contributor-greeter/) | Welcome new contributors | Custom messages, first-time detection, friendly onboarding |
| [auto-assign-reviewer](./auto-assign-reviewer/) | Assign PR reviewers | File ownership, team routing, intelligent assignment |

### 📝 Release & Documentation

| Tool | Purpose | Key Features |
|------|---------|--------------|
| [release-notes-generator](./release-notes-generator/) | Generate release notes | PR aggregation, categorization, markdown formatting |
| [changelog-bot](./changelog-bot/) | Maintain CHANGELOG.md | Auto-updates, conventional format, version tracking |
| [dependency-update-summarizer](./dependency-update-summarizer/) | Summarize dependency updates | Human-readable summaries, change highlighting, impact analysis |

## By Use Case

### Setting Up a New Repository

**Essential tools for new projects:**

1. **[branch-cleanup-bot](./branch-cleanup-bot/)** - Keep branches clean from day one
2. **[pr-size-labeler](./pr-size-labeler/)** - Help reviewers assess PR scope
3. **[auto-assign-reviewer](./auto-assign-reviewer/)** - Route PRs to the right people
4. **[first-time-contributor-greeter](./first-time-contributor-greeter/)** - Welcome contributors

### Maintaining Code Quality

**Tools for quality and standards:**

1. **[code-spell-checker](./code-spell-checker/)** - Catch typos early
2. **[commit-message-linter](./commit-message-linter/)** - Enforce commit standards
3. **[license-compliance-checker](./license-compliance-checker/)** - Ensure license compliance

### Managing High-Traffic Repositories

**Tools for busy projects:**

1. **[duplicate-issue-detector](./duplicate-issue-detector/)** - Reduce duplicate issues
2. **[auto-close-stale-prs](./auto-close-stale-prs/)** - Keep PR list manageable
3. **[pr-review-reminder](./pr-review-reminder/)** - Ensure timely reviews
4. **[issue-to-project-board](./issue-to-project-board/)** - Organize issues automatically

### Release Management

**Tools for releases:**

1. **[release-notes-generator](./release-notes-generator/)** - Generate release notes
2. **[changelog-bot](./changelog-bot/)** - Maintain changelog automatically
3. **[dependency-update-summarizer](./dependency-update-summarizer/)** - Understand dependency changes

## By Trigger Event

### On Pull Request Opened

- [pr-size-labeler](./pr-size-labeler/) - Label by size
- [auto-assign-reviewer](./auto-assign-reviewer/) - Assign reviewers
- [auto-label-by-path](./auto-label-by-path/) - Label by changed files
- [first-time-contributor-greeter](./first-time-contributor-greeter/) - Greet new contributors

### On Pull Request Closed/Merged

- [branch-cleanup-bot](./branch-cleanup-bot/) - Delete merged branch
- [changelog-bot](./changelog-bot/) - Update changelog

### On Issue Opened

- [duplicate-issue-detector](./duplicate-issue-detector/) - Check for duplicates
- [issue-to-project-board](./issue-to-project-board/) - Move to board
- [first-time-contributor-greeter](./first-time-contributor-greeter/) - Greet new contributors

### On Schedule (Cron)

- [branch-cleanup-bot](./branch-cleanup-bot/) - Clean stale branches
- [auto-close-stale-prs](./auto-close-stale-prs/) - Close stale PRs
- [pr-review-reminder](./pr-review-reminder/) - Send review reminders

### On Push

- [commit-message-linter](./commit-message-linter/) - Validate commits
- [code-spell-checker](./code-spell-checker/) - Check spelling

### On Release

- [release-notes-generator](./release-notes-generator/) - Generate notes

## Quick Reference

### Most Popular Combinations

**Starter Pack** (Essential automation):
```yaml
- branch-cleanup-bot
- pr-size-labeler
- auto-assign-reviewer
```

**Quality Pack** (Code standards):
```yaml
- code-spell-checker
- commit-message-linter
- license-compliance-checker
```

**Community Pack** (Open source projects):
```yaml
- first-time-contributor-greeter
- duplicate-issue-detector
- auto-close-stale-prs
```

**Release Pack** (Version management):
```yaml
- release-notes-generator
- changelog-bot
- dependency-update-summarizer
```

## Configuration Complexity

### Simple (Minimal configuration needed)

- [branch-cleanup-bot](./branch-cleanup-bot/)
- [pr-size-labeler](./pr-size-labeler/)
- [first-time-contributor-greeter](./first-time-contributor-greeter/)
- [auto-close-stale-prs](./auto-close-stale-prs/)

### Moderate (Some customization recommended)

- [auto-assign-reviewer](./auto-assign-reviewer/)
- [auto-label-by-path](./auto-label-by-path/)
- [commit-message-linter](./commit-message-linter/)
- [code-spell-checker](./code-spell-checker/)

### Advanced (Requires careful configuration)

- [license-compliance-checker](./license-compliance-checker/)
- [issue-to-project-board](./issue-to-project-board/)
- [duplicate-issue-detector](./duplicate-issue-detector/)
- [pr-review-reminder](./pr-review-reminder/)

## Permission Requirements

### Contents: Write

- [branch-cleanup-bot](./branch-cleanup-bot/)
- [changelog-bot](./changelog-bot/)

### Pull Requests: Write

- [pr-size-labeler](./pr-size-labeler/)
- [auto-assign-reviewer](./auto-assign-reviewer/)
- [auto-label-by-path](./auto-label-by-path/)
- [auto-close-stale-prs](./auto-close-stale-prs/)
- [pr-review-reminder](./pr-review-reminder/)
- [first-time-contributor-greeter](./first-time-contributor-greeter/)

### Issues: Write

- [duplicate-issue-detector](./duplicate-issue-detector/)
- [issue-to-project-board](./issue-to-project-board/)
- [first-time-contributor-greeter](./first-time-contributor-greeter/)

### Checks: Write

- [code-spell-checker](./code-spell-checker/)
- [commit-message-linter](./commit-message-linter/)
- [license-compliance-checker](./license-compliance-checker/)

## Getting Help

Each tool has detailed documentation in its own README. For general questions:

- Check the [main README](./README.md)
- Review [CONTRIBUTING.md](./CONTRIBUTING.md)
- Open an issue with the `question` label
- Browse existing issues and discussions

## Tool Status

All tools in this repository are:
- ✅ **Production Ready** - Tested and stable
- 📝 **Well Documented** - Complete README with examples
- 🔧 **Actively Maintained** - Regular updates and bug fixes
- 🆓 **Open Source** - MIT License

---

**Last Updated**: October 31, 2024

For the most current information, always refer to individual tool READMEs.

