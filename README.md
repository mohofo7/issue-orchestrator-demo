# tinytext

Tiny text helpers: `slugify`, `truncate` and `wordCount`.

This repo is a live demo of [IssuePilot](https://github.com/mohofo7/issue-pilot), an AI coding teammate for GitHub. Browse the [issues](../../issues) and [pull requests](../../pulls) to see it work:

1. A maintainer adds the `ai:spec` label to an issue, and IssuePilot comments with a spec.
2. The maintainer comments `/approve`, and IssuePilot opens a draft PR with the change and test results.
3. Review comments that start with `/fix` make IssuePilot update the PR.

Every IssuePilot comment links to a Langfuse trace of the run.

IssuePilot runs here as a GitHub Action: see [`.github/workflows/issuepilot.yml`](.github/workflows/issuepilot.yml) and [`.github/issuepilot.yml`](.github/issuepilot.yml).

```bash
npm test
```
