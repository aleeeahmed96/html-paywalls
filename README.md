# Paywall pages

Web pages that our apps show as premium screens. Each folder is one page. An app downloads the page its Remote Config names, then shows it from the phone.

| Page | Use |
|---|---|
| `checklist/` | Full screen, one or two plans, free-trial switch |
| `story/` | Full screen with moving slides |
| `exit-offer/` | Popup for a discount |
| `remove-ads/` | Popup for a one-time purchase |

**[See all 136 newer designs: paywalls, popups, banners, cards and floating timers, with pictures, every setting and the JSON](DESIGNS.md)**

`shared/` and `paywall.js` are used by all pages. The apps bring their own `paywall.js`; the one here is for opening a page in a browser.

## Change a page

1. Edit the page and push to `main`. Testers, whose links say `/main/`, see it on the next start.
2. When it is right, give it the next version: `git tag v2 && git push origin v2`. Never move or reuse a version.
3. In the release Remote Config, change `/v1/` in the links to `/v2/`. To go back, write `/v1/` again.

## Test a page first

Put it in a new folder, and point a Remote Config condition for testers at it:

    https://raw.githubusercontent.com/aleeeahmed96/html-paywalls/main/<folder>/index.html

## Rules

- This repo is public. No keys, passwords or private data in it.
- Prices always come from Google Play. Never write one into a page.
- Every file a page uses must be in this repo.

Fonts: Plus Jakarta Sans (`shared/jakarta-OFL.txt`). Animation player: lottie-web (`shared/lottie-LICENSE.md`).
