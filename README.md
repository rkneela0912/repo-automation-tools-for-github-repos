# Repo Automation Tools for GitHub Repos  
## Overview  
Repo Automation Tools for GitHub Repos is a unified collection of GitHub Actions and automation workflows that streamline common repository management tasks. Instead of maintaining separate repositories for each utility, this consolidated suite makes it easier to discover, install and manage actions that keep your GitHub projects healthy and maintainable.  
## Included Tools  
The following tools have been consolidated into this repo:  
- **branch-cleanup-bot** – automatically deletes merged branches to keep your repository tidy.  
- **duplicate-issue-detector** – detects duplicate issues using text similarity to reduce noise.  
- **auto-close-stale-prs** – closes stale pull requests after configurable timeouts ([github.com](https://github.com/rkneela0912/auto-close-stale-prs#:~:text=file%20%20Auto%20Close%20Stale,welcome%21%20Feel%20free%20to%3A%20Report)).  
- **license-compliance-checker** – scans dependencies for license compatibility and legal issues ([github.com](https://github.com/rkneela0912/license-compliance-checker#:~:text=file%20%20License%20Compliance%20Checker,easy%20Make%20your%20workflow%20more)).  
- **auto-assign-reviewer** – intelligently assigns reviewers based on file ownership and past contributions ([github.com](https://github.com/rkneela0912/auto-assign-reviewer#:~:text=file%20%20Auto%20Assign%20Reviewer,are%20welcome%21%20Feel%20free%20to)).  
- **code-spell-checker** – checks code comments and strings for spelling errors to catch typos before merge ([github.com](https://github.com/rkneela0912/code-spell-checker#:~:text=file%20%20Code%20Spell%20Checker,are%20welcome%21%20Feel%20free%20to)).  
- **release-notes-generator** – generates beautiful release notes from pull requests between tags ([github.com](https://github.com/rkneela0912/release-notes-generator#:~:text=file%20%20Release%20Notes%20Generator,are%20welcome%21%20Feel%20free%20to)).  
- **dependency-update-summarizer** – summarizes dependency updates in a human‑readable way.  
- **auto-label-by-path** – automatically labels pull requests based on changed file paths.  
- **issue-to-project-board** – moves issues to the appropriate project board automatically.  
- **commit-message-linter** – enforces conventional commit standards in pull request titles and commit messages.  
- **first-time-contributor-greeter** – greets first‑time contributors with a friendly message.  
- **pr-size-labeler** – labels pull requests by size (XS to XL) to help reviewers scope work.  
- **changelog-bot** – auto‑generates and updates a `CHANGELOG.md` from merged pull requests.  
- **pr-review-reminder** – sends reminders to reviewers when a pull request is awaiting review.  
Each tool lives in its own folder within this repository with its original source code and README.  
## Repository Structure  
Here is an example structure for this consolidated repository:  
```
/
├─ branch-cleanup-bot/
├─ duplicate-issue-detector/
├─ auto-close-stale-prs/
├─ license-compliance-checker/
├─ auto-assign-reviewer/
├─ code-spell-checker/
├─ release-notes-generator/
├─ dependency-update-summarizer/
├─ auto-label-by-path/
├─ issue-to-project-board/
├─ commit-message-linter/
├─ first-time-contributor-greeter/
├─ pr-size-labeler/
├─ changelog-bot/
└─ pr-review-reminder/
```
Each subdirectory contains the original action files and a README explaining usage.  
## Usage  
Because each tool is implemented as a reusable GitHub Action, you can reference them individually from your workflows. For example, to close stale pull requests automatically:  
```yaml
jobs:
  close_stale_prs:
    runs-on: ubuntu-latest
    steps:
      - uses: rkneela0912/repo-automation-tools-for-github-repos/auto-close-stale-prs@main
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```
You can similarly reference any other action using its folder name. Refer to the README in each folder for detailed configuration options.  
## Contributing  
Contributions are welcome! Feel free to open issues, suggest new features, or submit pull requests. Please follow the contribution guidelines from the original repositories.  
## License  
This consolidated repository is provided under the MIT License. Each included tool retains its original license; please check the individual folders for license details. 
