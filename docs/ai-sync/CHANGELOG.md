# Changelog

Newest first. One entry per deployed change.

Template:

```
## YYYY-MM-DD | Short title
- What changed:
- Files:
- Branch / PR:
- Approved by Arturo: yes (date)
- Tested: desktop / mobile / links / forms
- Done by: Claude or ChatGPT
- Open issues:
```

## 2026-12-15 | Creator Club 2.0: public page
- What changed: new Creator Club levels ladder (Member 30%, Partner 35% at 3, Insider 45% at 6, Ambassador 60% at 12, with $250 Deep Cleaning examples) and complimentary rewards list (Kitchen at Level 2, Bathroom at Level 3, Full Deep at Level 4), on the Creator Club page and in the Partner Portal for Program version 2 creators. Grandfathered creators keep the original portal ladder. `referral-partners/` copy updated to Creator Club 2.0 (Exclusive Creator Club, "Create. Save. Earn.", Creator Rates by level, content only for the first collaboration, new FAQ and FAQ schema, application wording, mobile anchor offset for #apply). No layout, style, component or form field changes.
- Files: `referral-partners/index.html`, `partner-portal/index.html`, `docs/ai-sync/CURRENT_STATUS.md`, `docs/ai-sync/CHANGELOG.md`
- Branch / PR: `feature/creator-club-2-page`
- Approved by Arturo: plan yes (Dec 15), deploy pending
- Tested: desktop and mobile render, #apply anchor below sticky header, JSON-LD valid, form field names unchanged, no long dashes
- Done by: Claude
- Open issues: the portal shows the new ladder only after the Apps Script sends version 2 for a creator; Creator Agreement waits for the Apps Script changes

## 2026-12-15 | Shared AI docs folder added
- What changed: created `docs/ai-sync/` with MASTER_CONTEXT, DESIGN_SYSTEM, WORKFLOW, CURRENT_STATUS and CHANGELOG. Technical docs only, no business numbers.
- Files: `docs/ai-sync/*.md` (new), `_config.yml` (new, one line: tells GitHub Pages not to publish the `docs/` folder on cleancleanersnyc.com). No website pages changed.
- Branch / PR: `docs/ai-sync-setup`
- Approved by Arturo: yes (Dec 15), merged as PR #2
- Tested: not applicable (docs only)
- Done by: Claude
- Open issues: none
