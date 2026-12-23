# tinytext

Tiny text helpers: `slugify`, `truncate`, `wordCount` and `readingTime`.

`readingTime(text, wordsPerMinute = 200)` returns the estimated minutes to read `text`, rounded up. `wordsPerMinute` is optional and must be a finite number greater than 0, otherwise a `RangeError` is thrown.

This repo is a live demo of [IssueOrchestrator](https://github.com/mohofo7/issue-orchestrator), an AI coding teammate for GitHub. Browse the [issues](../../issues) and [pull requests](../../pulls) to see it work:

1. A maintainer adds the `ai:spec` label to an issue, and IssueOrchestrator comments with a spec.
2. The maintainer comments `/approve`, and IssueOrchestrator opens a draft PR with the change and test results.
3. Review comments that start with `/fix` make IssueOrchestrator update the PR.

Every IssueOrchestrator comment links to a Langfuse trace of the run.

IssueOrchestrator runs here as a GitHub Action: see [`.github/workflows/issueorchestrator.yml`](.github/workflows/issueorchestrator.yml) and [`.github/issueorchestrator.yml`](.github/issueorchestrator.yml).

```bash
npm test
```
