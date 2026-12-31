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

1. Edit the page and push to `main`.
2. In Remote Config, raise that placement's `version`. Apps check the page on their next start.

## Test a page first

Put it in a new folder, and point a Remote Config condition for testers at it:

    https://raw.githubusercontent.com/aleeeahmed96/html-paywalls/main/<folder>/index.html

## Rules

- This repo is public. No keys, passwords or private data in it.
- Prices always come from Google Play. Never write one into a page.
- Every file a page uses must be in this repo.

Fonts: Plus Jakarta Sans (`shared/jakarta-OFL.txt`). Animation player: lottie-web (`shared/lottie-LICENSE.md`).
