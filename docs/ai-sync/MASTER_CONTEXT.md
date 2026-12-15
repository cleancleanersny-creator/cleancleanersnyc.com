# Master Context: cleancleanersnyc.com

Shared technical context for Arturo Martinez (founder and operations manager), Claude and ChatGPT.

> This repository is PUBLIC. These files must never contain prices, discounts, partner rewards, payout days, cleaner pay, deposit amounts, customer information, passwords, API keys or tokens. Business rules live in the private company Google Drive (HQ 2027, folder 09). If you need a number or a program term, read it there or ask Arturo.

## Where things live

| What | Where |
|---|---|
| Website code (this repo) | GitHub `cleancleanersny-creator/cleancleanersnyc.com`, branch `main` |
| Hosting | GitHub Pages with a custom domain (`CNAME`). Anything merged into `main` goes live within minutes. |
| Business rules, prices, programs, decisions, next steps | Private Google Drive, HQ 2027, folder 09 "ChatGPT & Claude Synchronization" |
| Approval rules for both AIs | Private Google Drive, HQ 2027, folder 00 "CEO Instructions & Approval Rules" |
| Technical status and change history | `docs/ai-sync/CURRENT_STATUS.md` and `docs/ai-sync/CHANGELOG.md` |
| How we work in this repo | `docs/ai-sync/WORKFLOW.md` |
| Design rules | `docs/ai-sync/DESIGN_SYSTEM.md` |

## Site structure

Static HTML site. No build step and no framework. Each page is a folder with an `index.html` (clean URLs), plus a few root `.html` files.

- **Shared assets:** `assets/css/site.css` (design tokens and components), `assets/js/site.js` (mobile menu, loads the chatbot, adds the Blog link to nav and footer), `assets/js/mikey.js` (Mikey Clean chatbot), `assets/js/convert.js` (conversion and click tracking), `assets/img/`, `assets/video/`.
- **Core pages:** `index.html`, `about/`, `pricing/`, `reviews/`, `faq/`, `facts/`, `insurance/`, `careers/`, `gift/`, `policies.html`, `privacy.html`, `terms.html`.
- **Service pages:** `deep-cleaning/`, `move-in-cleaning/`, `move-out-cleaning/`, `apartment-cleaning/`, `airbnb-cleaning/`, `recurring-cleaning/`, `steam-cleaning/`, `kitchen-steam-cleaning/`, `bathroom-steam-cleaning/`, `fridge-cleaning/`, `oven-cleaning/`, `post-construction-cleaning/`, `office-cleaning/`, `building-cleaning/`, `eco-friendly-cleaning/`, `pet-friendly-cleaning/`, `holiday-cleaning/`, `next-day-cleaning/`.
- **Local SEO pages:** `manhattan/`, `brooklyn/`, `queens/`, `bronx/`, `staten-island/`, each with service subpages (deep, house, kitchen steam, move out, post construction) and neighborhood subpages.
- **Content:** `blog/` (articles written by ChatGPT, posted by Arturo), `nyc-cleaning-cost-report/`, `company-book/`, `llms.txt`, `sitemap.xml`, `robots.txt`.
- **Partner programs:** `referral-partners/` (Creator Club), `creator-agreement/`, `partner-portal/`, `refer-a-friend/` and `refer-a-friend/portal/`, `realtor-partners/` and `realtor-partners/kit/`, `partners/<name>/` (personal partner landing pages), `ig/`.
- **Campaign pages:** `christmas.html` and other seasonal pages.
- **Internal pages (hidden from Google, chatbot skipped):** `guide.html`, `text.html`, `book.html`. The dispatch form is no longer in this repo (private Apps Script).

## External systems the site connects to

Zenbooker (booking links), Google Analytics 4, FormSubmit (quote forms), Google Apps Script (partner portal data and post-job automation), WhatsApp link. Keys and IDs for these live in their own dashboards, not in these docs.

## Ownership split

- **Claude:** website code, pull requests, technical docs in this folder.
- **ChatGPT:** blog article drafts (Arturo posts them), reviews of pull requests when asked.
- **Arturo:** approves every plan, every merge and every deploy.
