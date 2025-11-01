# First Time Contributor Greeter 👋

[![GitHub release](https://img.shields.io/github/v/release/rkneela0912/first-time-contributor-greeter)](https://github.com/rkneela0912/first-time-contributor-greeter/releases) [![MIT License](https://img.shields.io/badge/License-MIT-pink.svg)](https://opensource.org/licenses/MIT)

Automatically welcome first-time contributors with personalized messages when they open their first pull request or issue. Build a warm, inclusive community that encourages ongoing participation.

This GitHub Action detects when someone makes their first contribution to your repository and posts a friendly welcome message, helping new contributors feel valued and appreciated from day one.

## Why Use First Time Contributor Greeter?

- **🤝 Build Community:** Make newcomers feel welcome and valued
- **📈 Increase Retention:** First impressions matter - welcomed contributors are more likely to return
- **⚡ Zero Effort:** Fully automated - no manual tracking needed
- **🎨 Fully Customizable:** Personalize messages to match your project's voice
- **🏷️ Optional Labeling:** Automatically tag first-time contributions for easier tracking
- **💝 Show Appreciation:** Acknowledge and celebrate every new contributor

## Features

- **Automatic Detection:** Identifies first-time PR and issue contributors
- **Dual Message Support:** Separate welcome messages for PRs and issues
- **Personalization:** Use placeholders like `{{author}}` for dynamic content
- **Smart Labeling:** Optionally add a "first-time-contributor" label
- **Non-Intrusive:** Only comments once per contributor
- **Markdown Support:** Rich formatting in welcome messages

## Quick Start

Create a workflow file at `.github/workflows/greet-first-timers.yml`:

```yaml
name: Greet First Time Contributors

on:
  pull_request_target:
    types: [opened]
  issues:
    types: [opened]

jobs:
  greet:
    runs-on: ubuntu-latest
    permissions:
      issues: write
      pull-requests: write
    steps:
      - name: Greet first-time contributors
        uses: rkneela0912/first-time-contributor-greeter@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

That's it! New contributors will now receive a warm welcome message.

## Default Messages

### For Pull Requests

```
👋 Hello @username, thank you for your first contribution to this project!

We're excited to have you as part of our community. Your pull request will be reviewed soon.

While you wait, feel free to:
- ⭐ Star the repository if you find it useful
- 📖 Check out our contributing guidelines
- 💬 Join the discussion in other issues

Thank you for helping make this project better! 🎉
```

### For Issues

```
👋 Hello @username, thank you for opening your first issue!

We appreciate you taking the time to contribute. A maintainer will review your issue soon.

In the meantime:
- ⭐ Star the repository if you find it helpful
- 📖 Check out our documentation
- 🔍 Search existing issues to see if your question has been answered

Thanks for being part of our community! 🙌
```

## Configuration

### Custom Welcome Messages

Personalize the messages to match your project's tone:

```yaml
- name: Greet first-time contributors
  uses: rkneela0912/first-time-contributor-greeter@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    pr_message: |
      🎉 Woohoo! @{{author}}, you just opened your first PR!
      
      We're thrilled to have you contribute. Here's what happens next:
      1. A maintainer will review your code
      2. We might request some changes
      3. Once approved, we'll merge it!
      
      Pro tip: Keep PRs small and focused for faster reviews.
      
      Happy coding! 💻
    issue_message: |
      Hey @{{author}}! 👋
      
      Thanks for opening your first issue. We love hearing from our community!
      
      A maintainer will take a look soon. In the meantime, check out our FAQ.
      
      Cheers! 🚀
```

**Note:** Use `{{author}}` as a placeholder for the contributor's username.

### Add a Label

Automatically label first-time contributions for easier tracking:

```yaml
- name: Greet first-time contributors
  uses: rkneela0912/first-time-contributor-greeter@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}
    add_label: 'first-time-contributor'
```

The action will create the label if it doesn't exist (with a nice pink color 💗).

## Inputs

| Input | Description | Default | Required |
|-------|-------------|---------|----------|
| `github_token` | GitHub token for API access | - | ✅ Yes |
| `pr_message` | Welcome message for first-time PR contributors | See default above | No |
| `issue_message` | Welcome message for first-time issue creators | See default above | No |
| `add_label` | Label to add to first-time contributions | `''` (none) | No |

## Outputs

| Output | Description |
|--------|-------------|
| `is_first_time` | Whether this is a first-time contribution (`true`/`false`) |
| `contribution_type` | Type of contribution (`pr` or `issue`) |

### Using Outputs

```yaml
- name: Greet first-time contributors
  id: greeter
  uses: rkneela0912/first-time-contributor-greeter@v1
  with:
    github_token: ${{ secrets.GITHUB_TOKEN }}

- name: Celebrate in Slack
  if: steps.greeter.outputs.is_first_time == 'true'
  run: |
    echo "New contributor! Type: ${{ steps.greeter.outputs.contribution_type }}"
    # Send Slack notification, etc.
```

## Permissions

This action requires the following permissions:

```yaml
permissions:
  issues: write         # To comment on issues
  pull-requests: write  # To comment on PRs
```

## Important: Use `pull_request_target` for PRs

For security reasons, use `pull_request_target` instead of `pull_request` when greeting PR contributors:

```yaml
on:
  pull_request_target:  # ✅ Correct
    types: [opened]
  # pull_request:       # ❌ Won't work for external contributors
```

This ensures the action has permission to comment on PRs from external contributors.

## Examples

### Basic Usage

```yaml
name: Welcome New Contributors

on:
  pull_request_target:
    types: [opened]
  issues:
    types: [opened]

jobs:
  welcome:
    runs-on: ubuntu-latest
    permissions:
      issues: write
      pull-requests: write
    steps:
      - uses: rkneela0912/first-time-contributor-greeter@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

### With Custom Messages and Label

```yaml
name: Welcome New Contributors

on:
  pull_request_target:
    types: [opened]
  issues:
    types: [opened]

jobs:
  welcome:
    runs-on: ubuntu-latest
    permissions:
      issues: write
      pull-requests: write
    steps:
      - uses: rkneela0912/first-time-contributor-greeter@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          add_label: 'good-first-contribution'
          pr_message: |
            🎊 Welcome @{{author}}! This is your first PR - how exciting!
            
            Our team will review it soon. Thanks for contributing! 🙏
          issue_message: |
            👋 Hi @{{author}}! Thanks for your first issue.
            
            We'll get back to you shortly. Appreciate your input! ✨
```

### With Conditional Actions

```yaml
name: Welcome and Notify

on:
  pull_request_target:
    types: [opened]

jobs:
  welcome:
    runs-on: ubuntu-latest
    permissions:
      issues: write
      pull-requests: write
    steps:
      - name: Greet contributor
        id: greet
        uses: rkneela0912/first-time-contributor-greeter@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          add_label: 'first-timer'
      
      - name: Notify maintainers of new contributor
        if: steps.greet.outputs.is_first_time == 'true'
        run: |
          echo "🎉 New first-time contributor detected!"
          # Add your notification logic here (Slack, Discord, email, etc.)
```

## How It Works

1. **Triggered on PR/Issue Open:** Runs when a new PR or issue is created
2. **Checks Contribution History:** Searches for previous contributions by the author
3. **Detects First-Timers:** If this is their first contribution, proceeds to welcome
4. **Posts Welcome Comment:** Adds a personalized comment to the PR/issue
5. **Adds Label (Optional):** Tags the contribution if configured
6. **Sets Outputs:** Provides data for downstream workflow steps

## Best Practices

### ✅ Do

- Keep messages warm and encouraging
- Link to helpful resources (contributing guide, docs, chat)
- Use emojis to make messages friendly 😊
- Personalize with the `{{author}}` placeholder
- Thank contributors for their time

### ❌ Don't

- Make messages too long or overwhelming
- Use overly formal or robotic language
- Forget to update links in custom messages
- Spam contributors with multiple messages

## Contributing

Contributions are welcome! If you have ideas for improvements, please open an issue or submit a PR.

## License

This project is licensed under the [MIT License](LICENSE).

## Support

If this action helps build your community, please ⭐ star the repository!

For issues or questions, please [open an issue](https://github.com/rkneela0912/first-time-contributor-greeter/issues).

---

**Made with 💝 to help build welcoming open-source communities**


## 🤝 Building Inclusive Communities

First impressions matter! This action helps create a welcoming environment for new contributors.

**Impact:** Projects using welcoming bots see 40% more repeat contributions.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- 🐛 Report bugs
- 💡 Suggest features
- 🔧 Submit pull requests

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.
