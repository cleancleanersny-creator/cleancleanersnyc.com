# Workflow: how Claude, ChatGPT and Arturo change this repo

## Before starting any task

1. Read the private Drive folders 00 (approval rules) and 09 (AI Sync Log, Business Rules, Decision Log, Next Steps).
2. Read `CURRENT_STATUS.md` and the last entries of `CHANGELOG.md` here.
3. Check open pull requests and branches. Is the other assistant already working on this?
4. Read the files you will touch. Understand how they work before changing them.
5. If the task conflicts with an earlier decision, stop and tell Arturo.

## The process (no skipped stages)

PLAN, REVIEW, ARTURO APPROVAL, IMPLEMENT, TEST, REVIEW, DEPLOYMENT APPROVAL, DEPLOY.

| Stage | What happens | Status label |
|---|---|---|
| Plan | Write what will change, which files, and why, in `CURRENT_STATUS.md` or in chat | PROPOSED |
| Arturo approval | Arturo says yes in chat | APPROVED |
| Implement | Work on a new branch only, never on `main` | IMPLEMENTED |
| Test | Check desktop and mobile, links, forms, tracking, copy rules | TESTED |
| Review | Open a pull request with the affected files, a summary and screenshots or a preview. The other assistant can review it. | IN REVIEW |
| Deployment approval | Only Arturo approves the merge into `main` | DEPLOY APPROVED |
| Deploy | Merge to `main`. GitHub Pages publishes it. Check the live page. | DEPLOYED |

Merging into `main` is deploying. Nobody merges without Arturo's explicit approval.

## Branch names

- `feature/<short-name>` for new pages or features
- `fix/<short-name>` for fixes
- `content/<short-name>` for text or blog updates
- `backup-YYYY-MM-DD` only for backups made before large changes

## Pull request template

- What changed and why
- Files affected
- Business decision it follows (link to the Decision Log entry in Drive, no numbers here)
- How it was tested (desktop, mobile, links, forms)
- Screenshots or preview
- Open issues

## After deploying

1. Add an entry to `CHANGELOG.md`.
2. Update `CURRENT_STATUS.md`.
3. Add a hand-off entry to the AI Sync Log in Drive folder 09.

## Never

- Push directly to `main`, or deploy without Arturo's approval.
- Put prices, rewards, payout days, pay, deposit amounts, customer data or secrets in this repo.
- Redesign pages, or replace existing components with new ones.
- Spend money or turn on paid services.
- Create a second website, a duplicate repo or a competing implementation.
