# GitHub Activity Tracker

A lightweight CLI tool to fetch and display recent public GitHub activity for any user — directly from your terminal.

Project URL: https://roadmap.sh/projects/github-user-activity

## Installation

Clone the repo and install globally:

```bash
git clone https://github.com/git-o3/Github-Activity-Tracker.git
cd github-activity-tracker
npm install -g .
```

Once installed, the `gat` command is available anywhere on your machine.

## Usage

```bash
gat <username>
```

### Examples

```bash
gat sindresorhus
gat torvalds
gat your-username
```

### Output

```
Output:
- Pushed to main in sindresorhus/quickgpt-meta (Thu Apr 30 2026)
- Release in sindresorhus/quickgpt-meta (Thu Apr 30 2026)
- Closed an issue in sindresorhus/Gifski (Thu Apr 30 2026)
- IssueComment in sindresorhus/type-fest (Mon Apr 27 2026)
- PullRequest in avajs/ava (Mon Apr 27 2026)
```

## Supported Event Types

| Event | Output |
|---|---|
| `PushEvent` | Pushed to `<branch>` in `<repo>` |
| `IssuesEvent` | Opened / Closed an issue in `<repo>` |
| `IssueCommentEvent` | IssueComment in `<repo>` |
| `PullRequestEvent` | PullRequest in `<repo>` |
| `WatchEvent` | Starred `<repo>` |
| `CreateEvent` | Created `<branch/repo/tag>` in `<repo>` |
| `ForkEvent` | Forked `<repo>` |
| `ReleaseEvent` | Release in `<repo>` |

## Rate Limiting

This tool uses the GitHub public API without authentication, which has a limit of **60 requests per hour** per IP address.

If you see:
```
No recent activity found for user: <username>
```

You have likely hit the rate limit. Wait an hour and try again, or add a GitHub personal access token to the request headers to raise the limit to **5,000 requests per hour**:

```js
headers: {
    "User-Agent": "node.js-cli-app",
    "Authorization": "Bearer YOUR_TOKEN_HERE"
}
```

Generate a token at: https://github.com/settings/tokens — no scopes required for public data.

## Requirements

- Node.js v18+

## License

MIT