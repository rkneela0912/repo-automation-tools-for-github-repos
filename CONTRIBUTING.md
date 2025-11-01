# Contributing to Repository Automation Tools

Thank you for your interest in contributing! This document provides guidelines for contributing to this monorepo of GitHub Actions.

## How to Contribute

Contributions can take many forms:
- **Bug reports** - Found a problem? Let us know
- **Feature requests** - Have an idea for improvement? Share it
- **Code contributions** - Fix bugs or add features
- **Documentation** - Improve READMEs, add examples, clarify usage
- **New tools** - Propose and build new automation actions

## Getting Started

### 1. Fork and Clone

Fork this repository and clone your fork:

```bash
git clone https://github.com/YOUR_USERNAME/repo-automation-tools-for-github-repos.git
cd repo-automation-tools-for-github-repos
```

### 2. Create a Branch

Create a descriptive branch for your changes:

```bash
git checkout -b feature/add-new-feature
# or
git checkout -b fix/fix-bug-description
```

### 3. Make Your Changes

Navigate to the specific tool directory you want to modify:

```bash
cd <tool-name>
```

Each tool typically has this structure:
- `src/index.js` - Main source code
- `action.yml` - GitHub Action configuration
- `README.md` - Documentation
- `package.json` - Dependencies

### 4. Build and Test

If you modified a Node.js action, rebuild it:

```bash
npm install
npm run build
```

Test your changes:
- Create a test repository
- Add a workflow that uses your modified action
- Trigger the workflow and verify behavior
- Check action logs for errors

### 5. Update Documentation

Update the tool's README.md if you:
- Added new features
- Changed configuration options
- Fixed bugs that affect usage
- Added examples

### 6. Commit Your Changes

Use clear, descriptive commit messages following conventional commit format:

```bash
git commit -m "feat(branch-cleanup-bot): add support for custom branch patterns"
git commit -m "fix(pr-size-labeler): correct size calculation for binary files"
git commit -m "docs(auto-assign-reviewer): add team assignment example"
```

Commit message format:
- `feat(tool-name): description` - New features
- `fix(tool-name): description` - Bug fixes
- `docs(tool-name): description` - Documentation changes
- `refactor(tool-name): description` - Code refactoring
- `test(tool-name): description` - Test additions/changes
- `chore(tool-name): description` - Maintenance tasks

### 7. Push and Create Pull Request

Push your changes:

```bash
git push origin feature/add-new-feature
```

Create a pull request on GitHub with:
- Clear title describing the change
- Detailed description of what changed and why
- Link to related issues (if applicable)
- Screenshots or examples (if relevant)

## Code Guidelines

### General Principles

**Write Clear Code**: Code should be self-documenting. Use descriptive variable names and add comments for complex logic.

**Handle Errors Gracefully**: Always include error handling. Actions should fail with clear, actionable error messages.

**Log Appropriately**: Use `core.info()`, `core.warning()`, and `core.error()` to provide visibility into what the action is doing.

**Test Thoroughly**: Test happy paths, edge cases, and error conditions. Verify behavior in different repository configurations.

### Node.js Actions

Most actions in this monorepo use Node.js. Follow these conventions:

```javascript
const core = require('@actions/core');
const github = require('@actions/github');

async function run() {
  try {
    // Get inputs
    const token = core.getInput('github_token', { required: true });
    const octokit = github.getOctokit(token);
    
    // Log what you're doing
    core.info('Starting action...');
    
    // Do the work
    // ...
    
    // Report success
    core.info('Action completed successfully');
    
  } catch (error) {
    // Handle errors
    core.setFailed(`Action failed: ${error.message}`);
  }
}

run();
```

### Action Configuration

When modifying `action.yml`:

```yaml
name: 'Tool Name'
description: 'Clear, concise description'
author: 'rkneela0912'

inputs:
  github_token:
    description: 'GitHub token for API access'
    required: true
  
  optional_param:
    description: 'Description of what this does'
    required: false
    default: 'sensible-default'

runs:
  using: 'node20'
  main: 'dist/index.js'

branding:
  icon: 'appropriate-icon'
  color: 'blue'
```

### Documentation Standards

**README Structure**: Each tool's README should include:
1. Title and brief description
2. Features list
3. Quick start example
4. Configuration options table
5. Detailed usage examples
6. Troubleshooting section
7. License information

**Clear Examples**: Provide complete, working examples that users can copy and paste.

**Configuration Tables**: Document all inputs in a table format:

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `param_name` | What it does | Yes/No | Default value |

## Adding a New Tool

To add a completely new automation tool:

### 1. Create Directory Structure

```bash
mkdir new-tool-name
cd new-tool-name
```

### 2. Add Required Files

Create these files:
- `action.yml` - GitHub Action definition
- `src/index.js` - Main implementation
- `package.json` - Dependencies
- `README.md` - Documentation
- `LICENSE` - MIT License (or appropriate)

### 3. Implement the Action

Follow the patterns used in existing tools. Use `@actions/core` and `@actions/github` packages.

### 4. Build Distribution

```bash
npm install
npm run build
```

This creates `dist/index.js` which GitHub Actions will execute.

### 5. Document Thoroughly

Write a comprehensive README following the structure of existing tools.

### 6. Update Root README

Add your tool to the main repository README.md in the appropriate section.

### 7. Submit Pull Request

Create a PR with your new tool, explaining its purpose and use cases.

## Testing Guidelines

### Manual Testing

1. Create a test repository
2. Add a workflow file that uses your action
3. Test various scenarios:
   - Happy path (everything works)
   - Edge cases (unusual but valid inputs)
   - Error cases (invalid inputs, API failures)
4. Verify logs are clear and helpful
5. Check that errors are handled gracefully

### Test Checklist

- [ ] Action runs successfully in normal conditions
- [ ] Error messages are clear and actionable
- [ ] Logs provide useful information
- [ ] Permissions are correctly specified
- [ ] Configuration options work as documented
- [ ] Edge cases are handled properly
- [ ] No sensitive information is logged

## Pull Request Process

### Before Submitting

- [ ] Code follows the style guidelines
- [ ] All tests pass
- [ ] Documentation is updated
- [ ] Commit messages are clear
- [ ] Changes are focused and atomic

### PR Description Template

```markdown
## Description
Brief description of what this PR does

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Testing
How was this tested?

## Checklist
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] Tests pass
- [ ] No breaking changes (or clearly documented)
```

### Review Process

1. A maintainer will review your PR
2. Address any feedback or requested changes
3. Once approved, a maintainer will merge your PR
4. Your contribution will be included in the next release

## Code of Conduct

### Our Standards

**Be Respectful**: Treat everyone with respect. Harassment and discriminatory behavior are not tolerated.

**Be Constructive**: Provide helpful feedback. Focus on the code and ideas, not the person.

**Be Collaborative**: Work together to improve the project. Welcome newcomers and help them learn.

**Be Patient**: Everyone is learning. Take time to explain and teach.

### Reporting Issues

If you experience or witness unacceptable behavior, please report it by opening an issue or contacting the maintainers directly.

## Questions?

If you have questions about contributing:
- Open an issue with the `question` label
- Check existing issues and discussions
- Reach out to maintainers

## Recognition

Contributors will be recognized in:
- Release notes for significant contributions
- The repository's contributor list
- Individual tool documentation (for major contributions to specific tools)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for helping make repository automation better for everyone! 🎉

