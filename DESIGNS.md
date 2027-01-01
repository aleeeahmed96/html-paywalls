# Designs

Every design, how it looks, and what you can change from Remote Config. Any placement can show any design: put its link in `url`.

For a live preview, download this repo and open `guide/index.html` through a web server (`python3 -m http.server`, then `http://localhost:8000/guide/`).

Prices, trials and savings come from Google Play. The pictures use sample prices. Ratings, download counts and reviews in the pictures are samples too: a page shows them only when you give your own real ones in `data`.

```json
{ "placements": { "main": {
  "url": "https://raw.githubusercontent.com/aleeeahmed96/html-paywalls/main/l8-1-checklist/index.html",
  "version": "2",
  "plans": [ ...your plans, unchanged... ],
  "vars": { "accent": "#E91E63" }
} } }
```

Raise `version` with each change.

**Links for users name a fixed version.** `/main/` shows the newest files at once, which is right for testing. For real users write a
version instead, such as `/v1/`: then a mistake pushed here reaches nobody until you change the link.

**Pictures:** up to 1080 pixels wide is enough. The app makes a larger one smaller when it has more than 4 million pixels.

## Change this, get that

### Your colour

`l8-1-checklist`

<table><tr><td>

<img src="guide/thumbs/ex0.webp" width="200">

</td><td>

```json
"vars": {
  "accent": "#e91e63"
}
```

</td></tr></table>

### Two plans as cards

`l8-1-checklist`

<table><tr><td>

<img src="guide/thumbs/ex1.webp" width="200">

</td><td>

```json
"vars": {
  "plan_selector": "cards",
  "accent": "#0a8f5b"
}
```

</td></tr></table>

### Dark background

`l8-1-checklist`

<table><tr><td>

<img src="guide/thumbs/ex2.webp" width="200">

</td><td>

```json
"vars": {
  "background": "#1a0b2e",
  "accent": "#b26bff",
  "plan_selector": "pills"
}
```

</td></tr></table>

### Smaller square button

`l7-3-scanner`

<table><tr><td>

<img src="guide/thumbs/ex3.webp" width="200">

</td><td>

```json
"vars": {
  "cta_height": 52,
  "cta_radius": 8,
  "cta_text_size": 17,
  "cta_arrow": "none"
}
```

</td></tr></table>

### Own title and features

`l9-1-scanner-list`

<table><tr><td>

<img src="guide/thumbs/ex4.webp" width="200">

</td><td>

```json
"texts": {
  "en": {
    "title": "Read *every* file"
  }
},
"data": {
  "features": [
    "No ads",
    "PDF to Word",
    "Dark mode"
  ]
}
```

</td></tr></table>

### Clock on a popup

`popup-1-bow`

<table><tr><td>

<img src="guide/thumbs/ex5.webp" width="200">

</td><td>

```json
"vars": {
  "timer": "10:00",
  "accent": "#0a8f5b",
  "accent_end": "#2bd18b"
}
```

</td></tr></table>

### Blue Black Friday

`season-136-black-friday`

<table><tr><td>

<img src="guide/thumbs/ex6.webp" width="200">

</td><td>

```json
"vars": {
  "accent": "#2d7bff",
  "timer": "23:59:00"
}
```

</td></tr></table>

### Popup as exit sheet

`qr-141-grand-sale`

<table><tr><td>

<img src="guide/thumbs/ex7.webp" width="200">

</td><td>

```json
"vars": {
  "tap_exit": true
}
```

</td></tr></table>

### Banner that opens a paywall

`banner-5`

<table><tr><td>

<img src="guide/thumbs/ex8.webp" width="360">

</td><td>

```json
"actions": {
  "buy": "page:main"
},
"vars": {
  "timer": "02:00:00",
  "background": "#0f766e"
}
```

</td></tr></table>

### Floating timer, own clock

`float-1`

<table><tr><td>

<img src="guide/thumbs/ex9.webp" width="104">

</td><td>

```json
"vars": {
  "timer": "15:00",
  "show_close": false
}
```

</td></tr></table>

## All designs

### Layout 4

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/l4-1-free-vs-paid.webp" width="150"><br><code>l4-1-free-vs-paid</code></td><td align="center" width="25%"><img src="guide/thumbs/l4-2-free-vs-pro.webp" width="150"><br><code>l4-2-free-vs-pro</code></td></tr>
</table>

### Layout 5

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/l5-1-benefits.webp" width="150"><br><code>l5-1-benefits</code></td><td align="center" width="25%"><img src="guide/thumbs/l5-2-slider.webp" width="150"><br><code>l5-2-slider</code></td></tr>
</table>

### Layout 6

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/l6-1-free-vs-premium.webp" width="150"><br><code>l6-1-free-vs-premium</code></td><td align="center" width="25%"><img src="guide/thumbs/l6-2-feature-slider.webp" width="150"><br><code>l6-2-feature-slider</code></td><td align="center" width="25%"><img src="guide/thumbs/l6-3-feature-graphic.webp" width="150"><br><code>l6-3-feature-graphic</code></td><td align="center" width="25%"><img src="guide/thumbs/l6-4-social-proof.webp" width="150"><br><code>l6-4-social-proof</code></td></tr>
</table>

### Layout 7

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/l7-1-noter.webp" width="150"><br><code>l7-1-noter</code></td><td align="center" width="25%"><img src="guide/thumbs/l7-2-chat.webp" width="150"><br><code>l7-2-chat</code></td><td align="center" width="25%"><img src="guide/thumbs/l7-3-scanner.webp" width="150"><br><code>l7-3-scanner</code></td><td align="center" width="25%"><img src="guide/thumbs/l7-4-story.webp" width="150"><br><code>l7-4-story</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/l7-5-timeline.webp" width="150"><br><code>l7-5-timeline</code></td><td align="center" width="25%"><img src="guide/thumbs/l7-6-compare.webp" width="150"><br><code>l7-6-compare</code></td></tr>
</table>

### Layout 8

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/l8-1-checklist.webp" width="150"><br><code>l8-1-checklist</code></td><td align="center" width="25%"><img src="guide/thumbs/l8-2-compare.webp" width="150"><br><code>l8-2-compare</code></td><td align="center" width="25%"><img src="guide/thumbs/l8-3-social.webp" width="150"><br><code>l8-3-social</code></td><td align="center" width="25%"><img src="guide/thumbs/l8-4-red.webp" width="150"><br><code>l8-4-red</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/l8-5-calm.webp" width="150"><br><code>l8-5-calm</code></td><td align="center" width="25%"><img src="guide/thumbs/l8-6-purple.webp" width="150"><br><code>l8-6-purple</code></td></tr>
</table>

### Layout 9

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/l9-1-scanner-list.webp" width="150"><br><code>l9-1-scanner-list</code></td><td align="center" width="25%"><img src="guide/thumbs/l9-2-marketing.webp" width="150"><br><code>l9-2-marketing</code></td><td align="center" width="25%"><img src="guide/thumbs/l9-3-trial.webp" width="150"><br><code>l9-3-trial</code></td><td align="center" width="25%"><img src="guide/thumbs/l9-4-scan-id.webp" width="150"><br><code>l9-4-scan-id</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/l9-5-calm.webp" width="150"><br><code>l9-5-calm</code></td><td align="center" width="25%"><img src="guide/thumbs/l9-6-social.webp" width="150"><br><code>l9-6-social</code></td><td align="center" width="25%"><img src="guide/thumbs/l9-7-compare.webp" width="150"><br><code>l9-7-compare</code></td></tr>
</table>

### Discount popups 1 to 9

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/popup-1-bow.webp" width="150"><br><code>popup-1-bow</code></td><td align="center" width="25%"><img src="guide/thumbs/popup-2-cloud.webp" width="150"><br><code>popup-2-cloud</code></td><td align="center" width="25%"><img src="guide/thumbs/popup-3-ticket.webp" width="150"><br><code>popup-3-ticket</code></td><td align="center" width="25%"><img src="guide/thumbs/popup-4-burst.webp" width="150"><br><code>popup-4-burst</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/popup-5-dark.webp" width="150"><br><code>popup-5-dark</code></td><td align="center" width="25%"><img src="guide/thumbs/popup-6-paper.webp" width="150"><br><code>popup-6-paper</code></td><td align="center" width="25%"><img src="guide/thumbs/popup-7-party.webp" width="150"><br><code>popup-7-party</code></td><td align="center" width="25%"><img src="guide/thumbs/popup-8-page.webp" width="150"><br><code>popup-8-page</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/popup-9-document.webp" width="150"><br><code>popup-9-document</code></td></tr>
</table>

### Discount full screens 1 to 4

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/discount-screen-1.webp" width="150"><br><code>discount-screen-1</code></td><td align="center" width="25%"><img src="guide/thumbs/discount-screen-2.webp" width="150"><br><code>discount-screen-2</code></td><td align="center" width="25%"><img src="guide/thumbs/discount-screen-3.webp" width="150"><br><code>discount-screen-3</code></td><td align="center" width="25%"><img src="guide/thumbs/discount-screen-4.webp" width="150"><br><code>discount-screen-4</code></td></tr>
</table>

### Seasonal popups 101 to 109

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/season-101-christmas.webp" width="150"><br><code>season-101-christmas</code></td><td align="center" width="25%"><img src="guide/thumbs/season-102-new-year.webp" width="150"><br><code>season-102-new-year</code></td><td align="center" width="25%"><img src="guide/thumbs/season-103-1212.webp" width="150"><br><code>season-103-1212</code></td><td align="center" width="25%"><img src="guide/thumbs/season-104-1212-dark.webp" width="150"><br><code>season-104-1212-dark</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/season-105-blessed-friday.webp" width="150"><br><code>season-105-blessed-friday</code></td><td align="center" width="25%"><img src="guide/thumbs/season-106-black-friday.webp" width="150"><br><code>season-106-black-friday</code></td><td align="center" width="25%"><img src="guide/thumbs/season-107-noir-gold.webp" width="150"><br><code>season-107-noir-gold</code></td><td align="center" width="25%"><img src="guide/thumbs/season-108-neon-tag.webp" width="150"><br><code>season-108-neon-tag</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/season-109-countdown.webp" width="150"><br><code>season-109-countdown</code></td></tr>
</table>

### Seasonal paywalls 111 to 116

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/season-111-christmas.webp" width="150"><br><code>season-111-christmas</code></td><td align="center" width="25%"><img src="guide/thumbs/season-112-new-year.webp" width="150"><br><code>season-112-new-year</code></td><td align="center" width="25%"><img src="guide/thumbs/season-113-blessed-friday.webp" width="150"><br><code>season-113-blessed-friday</code></td><td align="center" width="25%"><img src="guide/thumbs/season-114-black-friday.webp" width="150"><br><code>season-114-black-friday</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/season-115-1212.webp" width="150"><br><code>season-115-1212</code></td><td align="center" width="25%"><img src="guide/thumbs/season-116-1212-dark.webp" width="150"><br><code>season-116-1212-dark</code></td></tr>
</table>

### Seasonal discount screens 131 to 136

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/season-131-christmas.webp" width="150"><br><code>season-131-christmas</code></td><td align="center" width="25%"><img src="guide/thumbs/season-132-new-year.webp" width="150"><br><code>season-132-new-year</code></td><td align="center" width="25%"><img src="guide/thumbs/season-133-1212.webp" width="150"><br><code>season-133-1212</code></td><td align="center" width="25%"><img src="guide/thumbs/season-134-1212-dark.webp" width="150"><br><code>season-134-1212-dark</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/season-135-blessed-friday.webp" width="150"><br><code>season-135-blessed-friday</code></td><td align="center" width="25%"><img src="guide/thumbs/season-136-black-friday.webp" width="150"><br><code>season-136-black-friday</code></td></tr>
</table>

### Sale popups 141 to 146

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/qr-141-grand-sale.webp" width="150"><br><code>qr-141-grand-sale</code></td><td align="center" width="25%"><img src="guide/thumbs/qr-142-11-11.webp" width="150"><br><code>qr-142-11-11</code></td><td align="center" width="25%"><img src="guide/thumbs/qr-143-12-12.webp" width="150"><br><code>qr-143-12-12</code></td><td align="center" width="25%"><img src="guide/thumbs/qr-144-black-friday.webp" width="150"><br><code>qr-144-black-friday</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/qr-145-christmas.webp" width="150"><br><code>qr-145-christmas</code></td><td align="center" width="25%"><img src="guide/thumbs/qr-146-new-year.webp" width="150"><br><code>qr-146-new-year</code></td></tr>
</table>

### Remove ads

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/remove-ads-6.webp" width="150"><br><code>remove-ads-6</code></td><td align="center" width="25%"><img src="guide/thumbs/remove-ads-8.webp" width="150"><br><code>remove-ads-8</code></td><td align="center" width="25%"><img src="guide/thumbs/remove-ads-popup-1.webp" width="150"><br><code>remove-ads-popup-1</code></td><td align="center" width="25%"><img src="guide/thumbs/remove-ads-popup-2.webp" width="150"><br><code>remove-ads-popup-2</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/remove-ads-screen-1.webp" width="150"><br><code>remove-ads-screen-1</code></td><td align="center" width="25%"><img src="guide/thumbs/remove-ads-screen-2.webp" width="150"><br><code>remove-ads-screen-2</code></td></tr>
</table>

### Exit popups

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/exit-folder-4.webp" width="150"><br><code>exit-folder-4</code></td><td align="center" width="25%"><img src="guide/thumbs/exit-lifetime-1.webp" width="150"><br><code>exit-lifetime-1</code></td><td align="center" width="25%"><img src="guide/thumbs/exit-lifetime-2.webp" width="150"><br><code>exit-lifetime-2</code></td><td align="center" width="25%"><img src="guide/thumbs/exit-offer-1.webp" width="150"><br><code>exit-offer-1</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/exit-offer-2.webp" width="150"><br><code>exit-offer-2</code></td><td align="center" width="25%"><img src="guide/thumbs/exit-paper-3.webp" width="150"><br><code>exit-paper-3</code></td><td align="center" width="25%"><img src="guide/thumbs/exit-plain.webp" width="150"><br><code>exit-plain</code></td><td align="center" width="25%"><img src="guide/thumbs/exit-wait.webp" width="150"><br><code>exit-wait</code></td></tr>
</table>

### Rating sheets

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/rate-enjoying.webp" width="150"><br><code>rate-enjoying</code></td><td align="center" width="25%"><img src="guide/thumbs/rate-loving.webp" width="150"><br><code>rate-loving</code></td></tr>
</table>

### Watch an ad or go Pro

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/ad-or-pro-1.webp" width="150"><br><code>ad-or-pro-1</code></td><td align="center" width="25%"><img src="guide/thumbs/ad-or-pro-2.webp" width="150"><br><code>ad-or-pro-2</code></td></tr>
</table>

### Discount banners 1 to 12

<table>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-1.webp" width="360"><br><code>banner-1</code></td><td align="center" width="50%"><img src="guide/thumbs/banner-2.webp" width="360"><br><code>banner-2</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-3.webp" width="360"><br><code>banner-3</code></td><td align="center" width="50%"><img src="guide/thumbs/banner-4.webp" width="360"><br><code>banner-4</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-5.webp" width="360"><br><code>banner-5</code></td><td align="center" width="50%"><img src="guide/thumbs/banner-6.webp" width="360"><br><code>banner-6</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-7.webp" width="360"><br><code>banner-7</code></td><td align="center" width="50%"><img src="guide/thumbs/banner-8.webp" width="360"><br><code>banner-8</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-9.webp" width="360"><br><code>banner-9</code></td><td align="center" width="50%"><img src="guide/thumbs/banner-10.webp" width="360"><br><code>banner-10</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-11.webp" width="360"><br><code>banner-11</code></td><td align="center" width="50%"><img src="guide/thumbs/banner-12.webp" width="360"><br><code>banner-12</code></td></tr>
</table>

### Seasonal banners 101 to 109

<table>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-101-christmas.webp" width="360"><br><code>banner-101-christmas</code></td><td align="center" width="50%"><img src="guide/thumbs/banner-102-new-year.webp" width="360"><br><code>banner-102-new-year</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-103-1212.webp" width="360"><br><code>banner-103-1212</code></td><td align="center" width="50%"><img src="guide/thumbs/banner-104-1212-dark.webp" width="360"><br><code>banner-104-1212-dark</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-105-blessed-friday.webp" width="360"><br><code>banner-105-blessed-friday</code></td><td align="center" width="50%"><img src="guide/thumbs/banner-106-black-friday.webp" width="360"><br><code>banner-106-black-friday</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-107-noir-gold.webp" width="360"><br><code>banner-107-noir-gold</code></td><td align="center" width="50%"><img src="guide/thumbs/banner-108-neon-tag.webp" width="360"><br><code>banner-108-neon-tag</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/banner-109-countdown.webp" width="360"><br><code>banner-109-countdown</code></td></tr>
</table>

### Premium cards 1 to 7

<table>
<tr><td align="center" width="50%"><img src="guide/thumbs/card-1.webp" width="360"><br><code>card-1</code></td><td align="center" width="50%"><img src="guide/thumbs/card-2.webp" width="360"><br><code>card-2</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/card-3.webp" width="360"><br><code>card-3</code></td><td align="center" width="50%"><img src="guide/thumbs/card-4.webp" width="360"><br><code>card-4</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/card-5.webp" width="360"><br><code>card-5</code></td><td align="center" width="50%"><img src="guide/thumbs/card-6.webp" width="360"><br><code>card-6</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/card-7.webp" width="360"><br><code>card-7</code></td></tr>
</table>

### Remove ads banners and cards

<table>
<tr><td align="center" width="50%"><img src="guide/thumbs/remove-ads-banner-1.webp" width="360"><br><code>remove-ads-banner-1</code></td><td align="center" width="50%"><img src="guide/thumbs/remove-ads-banner-2.webp" width="360"><br><code>remove-ads-banner-2</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/remove-ads-banner-3.webp" width="360"><br><code>remove-ads-banner-3</code></td><td align="center" width="50%"><img src="guide/thumbs/remove-ads-banner-4.webp" width="360"><br><code>remove-ads-banner-4</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/remove-ads-card-1.webp" width="360"><br><code>remove-ads-card-1</code></td><td align="center" width="50%"><img src="guide/thumbs/remove-ads-card-2.webp" width="360"><br><code>remove-ads-card-2</code></td></tr>
<tr><td align="center" width="50%"><img src="guide/thumbs/remove-ads-card-3.webp" width="360"><br><code>remove-ads-card-3</code></td><td align="center" width="50%"><img src="guide/thumbs/remove-ads-card-4.webp" width="360"><br><code>remove-ads-card-4</code></td></tr>
</table>

### In place of an ad

<table>
<tr><td align="center" width="50%"><img src="guide/thumbs/no-fill-1.webp" width="360"><br><code>no-fill-1</code></td></tr>
</table>

### Floating timers 1 to 7

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/float-1.webp" width="104"><br><code>float-1</code></td><td align="center" width="25%"><img src="guide/thumbs/float-2.webp" width="104"><br><code>float-2</code></td><td align="center" width="25%"><img src="guide/thumbs/float-3.webp" width="104"><br><code>float-3</code></td><td align="center" width="25%"><img src="guide/thumbs/float-4.webp" width="104"><br><code>float-4</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/float-5.webp" width="104"><br><code>float-5</code></td><td align="center" width="25%"><img src="guide/thumbs/float-6.webp" width="104"><br><code>float-6</code></td><td align="center" width="25%"><img src="guide/thumbs/float-7.webp" width="104"><br><code>float-7</code></td></tr>
</table>

### Seasonal floating timers 121 to 127

<table>
<tr><td align="center" width="25%"><img src="guide/thumbs/float-121-christmas.webp" width="104"><br><code>float-121-christmas</code></td><td align="center" width="25%"><img src="guide/thumbs/float-122-new-year.webp" width="104"><br><code>float-122-new-year</code></td><td align="center" width="25%"><img src="guide/thumbs/float-123-1212.webp" width="104"><br><code>float-123-1212</code></td><td align="center" width="25%"><img src="guide/thumbs/float-124-1212-dark.webp" width="104"><br><code>float-124-1212-dark</code></td></tr>
<tr><td align="center" width="25%"><img src="guide/thumbs/float-125-blessed-friday.webp" width="104"><br><code>float-125-blessed-friday</code></td><td align="center" width="25%"><img src="guide/thumbs/float-126-black-friday.webp" width="104"><br><code>float-126-black-friday</code></td><td align="center" width="25%"><img src="guide/thumbs/float-127-christmas-gift.webp" width="104"><br><code>float-127-christmas-gift</code></td></tr>
</table>

## The placement

Everything Remote Config can say about one placement. Only `url` and `plans` are needed.

```json
{ "placements": {
  "main": {
    "url": "https://raw.githubusercontent.com/aleeeahmed96/html-paywalls/main/l8-1-checklist/index.html",
    "version": "3",
    "close_delay_ms": 3000,
    "plans": [
      { "id": "trial", "sku": "your_weekly_sku", "offer": "trial", "default": true },
      { "id": "paid", "sku": "your_yearly_sku", "offer": "none" }
    ],
    "actions": { "close": "page:exit" },
    "vars": { "accent": "#E91E63", "cta_animation": "shimmer" },
    "texts": { "en": { "title": "Read *every* file" } },
    "data": { "features": ["No ads", "PDF to Word"] }
  }
} }
```

| Key | Values | Default | What it does |
|---|---|---|---|
| `url` | link |  | The design. `asset:folder/page.html` is a page inside the app |
| `version` | any text |  | A new value makes every phone fetch the page on its next start. Without one a phone checks at most every 15 minutes |
| `enabled` | `true`, `false` | `true` | `false` switches the placement off |
| `display` | number | `-1` | `-1` every time, `0` never, `3` skips three times and shows on the fourth |
| `close_delay_ms` | 0 to 30000 | `0` | No X for this long, and on a paywall Back does nothing. 3000 is 3 seconds |
| `wait_ms` | 0 to 10000 | `2000` | How long a very first opening waits for the page to download |
| `style` | `full`, `popup`, `inline`, `floating` | the design's | Every design brings its own. Leave it out |
| `theme` | `app`, `system`, `light`, `dark` | the design's, or `app` | `app` follows the screen that opens it. Only for designs with a light and a dark look |
| `background` | `#RRGGBB` | the design's | Window colour until the page is drawn. To recolour the design itself, use `vars.background` |
| `immersive` | `true`, `false` | `false` | Hides the status and navigation bars |
| `scale` | 0.5 to 2 | `1` | Floating timers: size |
| `position` | `top`, `center` or `bottom`, then `_start` or `_end` | `bottom_end` | Floating timers: where it starts |
| `margin` | 0 to 400 | the app's, else `88` | Floating timers: space to the top or bottom edge, in dp |
| `plans` | list |  | What is sold, see below |
| `actions` | see below |  | What a button does |
| `vars`, `texts`, `data` |  |  | The look, the words and the lists: see All settings |

### Plans

The first plan is the main one. The second is the other side of a switch, or the second card.

| Key | Values | Default | What it does |
|---|---|---|---|
| `sku` | product ID |  | The product in Play Console |
| `id` | text | the `sku` | Your name for the plan, used by `buy:<id>` and `tags` |
| `type` | `subs`, `inapp` | `subs` | `inapp` is a one-time product |
| `offer` | `auto`, `trial`, `none`, or an offer ID | `auto` | `auto` takes the free trial if this person can get one, else the cheapest offer. `none` is the plain price |
| `base_plan` | base plan ID | any | Only this base plan |
| `default` | `true` | the first | Selected when the page opens |
| `consumable` | `true` | `false` | A one-time product that can be bought again |

### Actions

`"actions": { "close": "page:exit" }` changes the button named `close`. The names are `buy`, `close`, `restore`, `back` (the phone's back button) and `purchased` (what follows a purchase; it closes by default).

| Value | What it does |
|---|---|
| `buy` | Buys the selected plan |
| `buy:<id>` | Buys that plan |
| `close` | Closes |
| `page:<placement>` | Opens another placement, such as an exit offer |
| `open:https://...` | Opens a link |
| `restore` | Restores purchases |
| `retry` | Asks Play for the prices again |
| `custom:<name>` | Handed to the app |
| `none` | Nothing |

### RevenueCat instead of a design

In app 102, `rc_renderer` shows a paywall made in RevenueCat. It goes into `in_app_purchase_debug_v2` or `in_app_purchase_release_v2`, in the block of its paywall (`main_paywall_screen`, its `discount_popup`, `exit_popup`, `remove_ads` and so on):

```json
{ "main_paywall_screen": { "rc_renderer": { "rc_enable": true, "placement_position": "main" } } }
```

| Key | What it does |
|---|---|
| `rc_enable` | `true` shows RevenueCat's paywall, `false` the design |
| `placement_position` | The placement's name in RevenueCat |
| `allow_offering_fallback` | `true` takes RevenueCat's current offering when that placement has none |
| `analytics_name` | A short name in the events, 1 to 8 of `a-z 0-9 _` |

When and how often a paywall opens is set in `paywall_config_debug` and `paywall_config_release`, as before.

## All settings

These go inside the placement, in the part named in the second column.

| Setting | Goes in | Values | What it does |
|---|---|---|---|
| `accent` | `vars` | `#RRGGBB` | Main colour. Button, switch and ticks |
| `accent_end` | `vars` | `#RRGGBB` | Button end colour. Designs with a two-colour button |
| `on_accent` | `vars` | `#RRGGBB` | Button text colour. Black or white is picked for you when you leave it out |
| `background` | `vars` | `#RRGGBB` | Background. Also replaces a painted background. The text turns light or dark to stay readable |
| `text` | `vars` | `#RRGGBB` | Text colour |
| `muted` | `vars` | `#RRGGBB` | Small text colour |
| `badge` | `vars` | `#RRGGBB` | Badge colour. "Save 84%" and "3 days free" |
| `plan_selector` | `vars` | `toggle`, `switch`, `list`, `cards`, `pills`, `social`, `calm`, `purple`, `compact` | Plan selector. How the user picks a plan |
| `max_plans` | `vars` | number, about 1 to 4 | Most plans shown. 2 by default. Needs as many plans in the plans list. On a small phone the third may need a scroll |
| `title_size` | `vars` | number, about 14 to 40 | Title size |
| `cta_height` | `vars` | number, about 40 to 80 | Button height |
| `cta_radius` | `vars` | number, about 0 to 40 | Button corners. 0 is square |
| `cta_text_size` | `vars` | number, about 12 to 26 | Button text size |
| `cta_animation` | `vars` | `board`, `shimmer`, `pulse`, `shake`, `slide_horizontal`, `sway`, `wobble`, `none` | Button animation |
| `cta_arrow` | `vars` | `arrow`, `chevron`, `none` | Button arrow |
| `cta_all_caps` | `vars` | `true`, `false` | Button in capitals |
| `close_position` | `vars` | `start`, `end` | Close button side. start is left, end is right (mirrored in Arabic) |
| `close_circle` | `vars` | `true`, `false` | Circle behind close |
| `close_color` | `vars` | `#RRGGBB` | Close colour |
| `close_delay_ms` | the placement | number, about 0 to 30000 | Close button appears after. In milliseconds: 3000 is 3 seconds. Until then there is no X, and on a paywall Back does nothing. 0 shows it at once |
| `timer` | `vars` | text | Countdown. "10:00" or "23:59:00". 0 hides it. Shown by designs that have a clock |
| `timer_end` | `vars` | `stay`, `restart`, `close`, `hide` | When the clock ends |
| `discount_percent` | `vars` | number, about 1 to 90 | Discount %. Only for a plan where Play has no first price. Otherwise the real saving is worked out from Play |
| `tap_exit` | `vars` | `true`, `false` | Tap to Exit button |
| `exit_action` | `vars` | text | What Exit does. close, or custom:exit for the app to handle |
| `hide_toggle` | `vars` | `true`, `false` | Hide the trial switch. Designs with a switch |
| `full_screen_click` | `vars` | `true`, `false` | A tap anywhere buys |
| `hero` | `vars` | link in this repo | Picture. A picture, a Lottie .json or a .webm video |
| `hero_height` | `vars` | number, about 80 to 420 | Picture height. On a short screen the picture shrinks by itself, so the button stays in view |
| `background_image` | `vars` | link in this repo | Background picture |
| `show_restore` | `vars` | `true`, `false` | Restore link |
| `terms_url` | `vars` | text | Terms link |
| `privacy_url` | `vars` | text | Privacy link |
| `benefits_icon` | `vars` | `tick`, `mark`, `own`, `chip` | Benefit icons |
| `title` | `texts`.en | text | Title. *word* is coloured, [word] becomes a pill |
| `cta` | `texts`.en | text | Button text |
| `cta_offer` | `texts`.en | text | Discount button text. For seasonal designs |
| `body` | `texts`.en | text | Second line. Also switch on "Show the second line", unless a tap opens a paywall |
| `title_key` | `vars` | text | Built-in title. A translated text by its name: special_discount, limited_offer, exclusive, go_pro, unlock_premium, remove_ads |
| `cta_key` | `vars` | text | Built-in button text. seasonal_banner_claim, claim_now, unlock_now, go_premium, cta_upgrade, cta_remove_ads, cta_try_premium |
| `show_body` | `vars` | `true`, `false` | Show the second line. Shown by itself when a tap opens a paywall |
| `show_price` | `vars` | `true`, `false` | Show the price. Always shown when a tap buys |
| `show_terms` | `vars` | `true`, `false` | Show "Cancel anytime". Always shown when a tap buys |
| `show_discount` | `vars` | `true`, `false` | Show the saving. Needs a lower first price in Play |
| `show_close` | `vars` | `true`, `false` | Close button |
| `close_circle_color` | `vars` | `#RRGGBB` | Close circle colour. Needs the circle behind close, or a banner with a close button |
| `highlight` | `vars` | `#RRGGBB` | Colour of the saving |
| `radius` | `vars` | number, about 0 to 40 | Corners |
| `margin_x` | `vars` | number, about 0 to 40 | Space at the sides. 16 by default |
| `margin_y` | `vars` | number, about 0 to 40 | Space above and below. 8 by default |
| `min_height` | `vars` | number, about 60 to 260 | Least height |
| `icon_url` | `vars` | link in this repo | Picture |
| `timer_text_color` | `vars` | `#RRGGBB` | Clock colour |
| `ribbon_top` | `vars` | number, about 0 to 1 | Clock: top. 0 is the top of the picture, 1 the bottom |
| `ribbon_bottom` | `vars` | number, about 0 to 1 | Clock: bottom |
| `ribbon_start` | `vars` | number, about 0 to 1 | Clock: left |
| `ribbon_end` | `vars` | number, about 0 to 1 | Clock: right |
| `scale` | the placement | number, about 0.5 to 2 | Size. 1 is as designed. Seen in the app, not in this preview |
| `position` | the placement | `bottom_end`, `bottom_start`, `center_end`, `center_start`, `top_end`, `top_start` | Where it starts. The user can drag it. Seen in the app, not in this preview |
| `features` | `data` | list | Features, one per line. Fills the benefits and the Free / Pro table |
| `selected` | `vars` | `#RRGGBB` | Selected plan, switch and ticks. Follows the main colour |
| `badge_text` | `vars` | `#RRGGBB` | Badge text colour. Black or white is picked for you |
| `surface` | `vars` | `#RRGGBB` | Cards, rows and tables. One colour for all of them |
| `border` | `vars` | `#RRGGBB` | Lines around cards and rows |
| `check` | `vars` | `#RRGGBB` | Ticks |
| `cross` | `vars` | `#RRGGBB` | Crosses in the table |
| `title_start` | `vars` | `#RRGGBB` | Title, first colour. Designs with a two-colour title |
| `title_end` | `vars` | `#RRGGBB` | Title, last colour |
| `title_accent` | `vars` | `#RRGGBB` | *Word* in the title |
| `cta_margin_top` | `vars` | number, about 0 to 60 | Space above the button |
| `cta_margin_bottom` | `vars` | number, about 0 to 40 | Space below the button. Designs with a line under the button |
| `close_size` | `vars` | number, about 8 to 32 | Size of the X |
| `close_top` | `vars` | number, about 0 to 60 | Close button: from the top |
| `close_side` | `vars` | number, about 0 to 60 | Close button: from the side |
| `background_scrim` | `vars` | number, about 0 to 1 | Shade over the background picture. 0 is none, 1 is full. 0.55 by default |
| `hero_bleed` | `vars` | `true`, `false` | Picture up to the screen edges |
| `hero_light` | `vars` | link in this repo | Picture in light theme. For designs that have a light and a dark look |
| `slide_ms` | `vars` | number, about 1000 to 10000 | Time per picture. In milliseconds, 3000 by default |
| `plan_name` | `vars` | text | Name on the plan card |
| `plan_description` | `vars` | text | Text on the plan card |
| `downloads` | `data` | text | Number of downloads. Such as 10M+. Only a true number |
| `downloads_label` | `data` | text | Word under that number |
| `rating` | `data` | text | Rating. Such as 4.8. Only a true one |
| `reviews_count` | `data` | text | Number of reviews. Such as 120K. Only a true number |

More, for finer work:

- `data.features`: a list of texts, or of `{ "text", "icon", "icon_url", "sub", "free_value": "yes|no|limited", "free_text", "pro_text" }`. Icons: `all`, `ads`, `fast`, `support`, `crown`, `shield`, `star`, `lock`, `bell`, `card`, `sparkle`, `infinity`.
- `data.benefits` is the same list for the benefits alone, and `data.free_vs_paid` (or `data.compare`) the same for the Free / Pro table alone. Use them when the two should differ; otherwise `features` fills both.
- `data.benefits_no_trial`: up to three entries, shown instead of the trial steps to people who get no free trial.
- `data.slides`: `[{ "image", "image_light", "title", "subtitle" }]` for designs with moving pictures.
- `data.reviews`: `[{ "title", "text", "name", "rating" }]`. Only true ones; without them that part stays away.
- `data.tags`: your own badge per plan, by its `id`: `{ "yearly": "Best value" }`.
- `data.top` and `data.bottom`: the whole screen as a list of blocks, as in layout 9 of the old SDK. Copy the lists from a design's `index.html` and rearrange them.
- `ad_action`: what Watch Ad does in `ad-or-pro-1` and `ad-or-pro-2`, `custom:watch_ad` by default.
- `keep_default`: `true` lets `l8-6-purple` start with your default plan. It starts with the plan without a trial otherwise.
- Every setting except a colour works in `vars` or in `data`; `vars` wins. Colours go in `vars`.
- `texts` takes every language: `{ "en": { "title": "..." }, "ar": { "title": "..." } }`. Languages you leave out keep the built-in text (27 languages).

## Banners, cards and floating timers

They are part of a screen instead of opening over it. In app 102 the places are `home_banner`, `settings_card` and `home_timer` (floating); each stays empty until Remote Config names a design for it.

- **A tap buys** the plan at once. The banner then always shows its price and terms. To open a paywall instead: `"actions": { "buy": "page:main" }`.
- It shows only when Play has a price for its plan, and only to people who do not own it. After a close (`show_close`) it stays away until the app starts again.
- `"display"` works as on a paywall: `3` skips three starts of the screen and shows on the fourth.
- A floating timer also takes `"scale": 0.8`, `"position": "bottom_end"` and `"margin": 144` (space to the edge, in dp; leave it out and the app keeps the timer clear of its own buttons) next to `url`.
- `timer_end` is `close` here: the banner goes away with its clock. `restart` and `stay` keep it. The clock starts again each time the app starts.
- `cta_animation` can be `pulse`, `shimmer` or `none`. `tile`, `tile_text`, `tile_sep` and `tile_line` colour the clock.

```json
{ "placements": {
  "home_banner": {
    "url": "https://raw.githubusercontent.com/aleeeahmed96/html-paywalls/main/banner-5/index.html",
    "plans": [{ "id": "weekly", "sku": "your_weekly_sku" }],
    "actions": { "buy": "page:main" },
    "vars": { "timer": "02:00:00", "show_close": true }
  },
  "home_timer": {
    "url": "https://raw.githubusercontent.com/aleeeahmed96/html-paywalls/main/float-1/index.html",
    "plans": [{ "id": "weekly", "sku": "your_weekly_sku" }],
    "position": "bottom_end", "scale": 0.9
  }
} }
```

## Buttons the app has to handle

- Rating sheets send `custom:rate_1` to `custom:rate_5`.
- Watch an ad or go Pro sends `custom:watch_ad`.
- Exit popups close the page. Set `exit_action` to `custom:exit` when the app should close itself.

The app receives these in `onCustomAction`.

## Every colour

All of these go in `vars`. A colour you leave out follows the one in the last column, or stays as designed. A design uses only the colours of the parts it has.

| Colour | What it colours | Follows |
|---|---|---|
| `surface` | Cards, rows, tables, switches |  |
| `border` | Their lines |  |
| `selected` | Chosen plan, switch, ticks | `accent` |
| `card` | Cards | `surface` |
| `row` | Plan rows | `surface` |
| `table` | The Free / Pro table | `surface` |
| `toggle` | The box of the trial switch | `surface` |
| `track` | The switch when it is off | `surface` |
| `chip` | Squares behind icons | `surface` |
| `sheet` | The panel at the bottom | `background` |
| `card_line` | Line around cards | `border` |
| `row_line` | Line around plan rows | `border` |
| `table_line` | Lines of the table | `border` |
| `toggle_line` | Line around the switch box | `border` |
| `sheet_line` | Line around the bottom panel | `border` |
| `divider` | Lines between rows | `border` |
| `row_on` | Chosen plan | `selected`, mixed |
| `row_on_line` | Line around the chosen plan | `selected`, then `accent` |
| `switch_on` | The switch when it is on | `selected`, then `accent` |
| `check` | Ticks | `selected`, then `accent` |
| `cross` | Crosses |  |
| `off` | A mark that is not chosen |  |
| `pro` | The Pro column's heading | `selected`, then `accent` |
| `pro_fill` | Behind the Pro column | `pro`, mixed |
| `badge` | "3 days free", "Save 84%" |  |
| `badge_text` | Text on it | picked for you |
| `save` | "Save 84%" alone | `badge` |
| `save_text` | Text on it | `badge_text` |
| `trial_badge` | Trial badge alone | `badge`, then `accent` |
| `title_start` | Two-colour title, first | `text` |
| `title_end` | Two-colour title, last | `text` |
| `title_accent` | The *word* in the title | `accent` |
| `segment` | Chosen side of a two-part switch | `accent` |
| `segment_text` | Text on it | `on_accent` |
| `sub` | Second lines | `muted` |
| `soft` | Quiet lines | `muted` |
| `steps` | The trial steps | `accent` |
| `glow` | Light behind the page | none |
| `fill` | Banners: a painted button | `accent` replaces it |
| `tile` | Banners: boxes of the clock |  |
| `tile_text` | Banners: numbers of the clock |  |
| `tile_sep` | Banners: dots between them |  |
| `tile_line` | Banners: line around the boxes |  |
| `old` | Old price, struck through |  |
| `no_payment` | "No Payment Now" |  |
| `cost` | Price on the plan card | `text` |
| `price_on` | Price of the chosen plan (purple picker) | `accent` |
| `row_on_grad` | Chosen plan (purple picker) | `row_on` |
| `radio` | Ring of a plan that is not chosen | `muted` |
| `check_ink` | The mark inside a tick | white |
| `free_tick` | Ticks in the Free column | `check` |
| `pro_head` | The word Pro above the table | `pro` |
| `pro_line` | Line around the Pro column | `pro` |
| `table_head` | Words above the table | `muted` |
| `accent_mid` | Middle of a two-colour button |  |
| `title_mid` | Middle of a two-colour title |  |
| `corner` | Corner badge |  |
| `corner_text` | Text on it | white |
| `rule` | Lines beside a heading | `muted` |
| `track_line` | Line around a two-part switch | none |
| `dot` | Dots under moving pictures | `muted` |
| `dot_on` | The current dot | `accent` |
| `laurel` | Laurels beside the numbers | `text` |
| `proof_star` | Stars beside the rating |  |
| `review` | Behind a review | `card` |
| `step` | Circles of the trial steps | `card` |
| `step_on` | The first circle | `card` |
| `step_ink` | Icons in them | `text` |
| `step_line` | Line between them | `border` |
| `step_title` | The first step's title | `text` |
| `soft_accent` | Small label above a title |  |
| `grey` | Quiet button of an exit popup |  |
| `crown` | The crown |  |
| `ring_text` | Number inside the ring |  |
| `ray` | Rays behind the picture |  |
| `warm` | Warm light at the top |  |
| `orb` | Banners: round arrow |  |
| `on_orb` | Banners: arrow in it |  |
| `rim` | Timers: ring around the disc |  |

## The first four pages

`checklist`, `story`, `exit-offer` and `remove-ads` were made before the others. They take the placement keys and the settings listed here, not the ones above.

### checklist

`plans`: the first, and the other side of its switch when the first has a free trial.

| Setting | What it does |
|---|---|
| `vars.accent`, `vars.accent_text` | Main colour, and the text on it |
| `vars.cta_animation` | `sway` by default |
| `vars.page`, `card`, `line` | Background, cards and their lines |
| `vars.ink`, `row`, `soft`, `faint`, `off` | Title, list, second lines, smallest text, switch when off |
| `data.hero` | A picture in place of the animation |
| `data.features` | Names of this page's texts: `["f_ads", "f_fast"]` |

Texts: `title`, `sub_trial`, `sub_paid`, `access_week`, `access_month`, `access_year`, `access_`, `billed_title_`, `trial_enabled`, `billed_title_week`, `billed_title_month`, `billed_title_year`, `billed_week`, `billed_month`, `billed_year`, `price_per_`, `price_per_week`, `price_per_month`, `price_per_year`, `offline`, `unavailable`, `cta`, `cta_free`, `cancel`, `intro_per_week`, `intro_per_month`, `intro_per_year`, `intro_first`, `intro_then`, `trial_on`, `trial_off`, `f_fast`, `f_all`, `f_ads`, `f_support`.

### story

`plans`: any; two or three fit. Always dark.

| Setting | What it does |
|---|---|
| `vars.accent`, `glow`, `soft` | Main colour, light behind the page, quiet text |
| `vars.cta_animation` | `board` by default |
| `data.slides` | `[{ "image", "title", "sub" }]` |
| `data.downloads` | Such as `10M+`. Hidden without it; only a true number |

Texts: `s1`, `s1_sub`, `s2`, `s2_sub`, `s3`, `s3_sub`, `name_`, `name_week`, `name_month`, `name_year`, `due_today`, `free_for`, `renews`, `price_per_week_small`, `billed_week`, `billed_month`, `billed_year`, `price_per_`, `price_per_week`, `price_per_month`, `price_per_year`, `offline`, `unavailable`, `cta`, `cta_free`, `cancel`, `intro_per_week`, `intro_per_month`, `intro_per_year`, `intro_first`, `intro_then`, `downloads`.

### exit-offer

`plans`: one, best with a lower first price in Play. Without one there is no clock and no percent.

| Setting | What it does |
|---|---|
| `vars.accent` | Main colour |
| `vars.seconds` | Length of the clock, `300` by default |

Texts: `title`, `title_plain`, `sub_trial`, `price_per_`, `price_per_week`, `price_per_month`, `price_per_year`, `offline`, `unavailable`, `cta`, `cancel`, `intro_per_week`, `intro_per_month`, `intro_per_year`, `intro_first`, `intro_then`.

### remove-ads

`plans`: one, usually a one-time product.

| Setting | What it does |
|---|---|
| `vars.red` | Main colour |
| `vars.card`, `ink`, `soft` | Card, title, second lines |
| `vars.pill`, `line`, `x` | Price box, lines, close |

Texts: `enjoy`, `title`, `focus`, `lifetime`, `sub_trial`, `price_per_`, `price_per_week`, `price_per_month`, `price_per_year`, `offline`, `unavailable`, `cta`, `intro_per_week`, `intro_per_month`, `intro_per_year`, `intro_first`, `intro_then`.

## Every text

Any of these can be replaced under its name: `"texts": { "en": { "cancel": "Stop any time" } }`. `%1$s` and `%2$s` are filled in by the page, so keep them. Most designs use only a few. `title` and `body` are empty until you set them on a banner.

<details><summary>All 264 texts</summary>

| Name | English |
|---|---|
| `title` | Unlock All Features |
| `title_full` | Unlock the Full Experience |
| `app_pro` | %1$s PRO |
| `subtitle_1` | Unlock all features today |
| `cta` | Continue |
| `cta_free` | Continue for FREE |
| `slash_week` | /week |
| `slash_month` | /month |
| `slash_year` | /year |
| `per_week_of` | %1$s per week |
| `per_month_of` | %1$s per month |
| `per_year_of` | %1$s per year |
| `free_then` | Free for %1$s, then %2$s |
| `trial_comma` | %1$s free trial, %2$s |
| `trial_then` | %1$s free trial, then %2$s |
| `first_free` | First %1$s of trial usage are FREE, %2$s. |
| `renew_trial` | %1$s free then %2$s auto-renews cancel anytime |
| `just_renew` | Just %1$s auto-renews cancel anytime |
| `sub_paid` | Get the Premium version for %1$s. |
| `intro_for` | %1$s for the first %2$s |
| `then_price` | then %1$s |
| `then_clause` | , then %1$s |
| `terms` | Cancel anytime. Auto-renews. |
| `terms_once` | One-time payment. No subscription. |
| `loading` | Loading price… |
| `offline` | Connect to the internet to see the price |
| `unavailable` | Plans are temporarily unavailable. Please wait… |
| `name_` | Lifetime |
| `name_week` | Weekly |
| `name_month` | Monthly |
| `name_year` | Yearly |
| `access_` | Lifetime Access |
| `access_week` | Weekly Access |
| `access_month` | Monthly Access |
| `access_year` | Annual Access |
| `trial_enabled` | Trial Enabled |
| `billed_title_week` | Billed Weekly |
| `billed_title_month` | Billed Monthly |
| `billed_title_year` | Billed Yearly |
| `billed_week` | Billed weekly |
| `billed_month` | Billed monthly |
| `billed_year` | Billed yearly |
| `trial_on` | Free Trial Enabled |
| `trial_off` | Enable Free Trial |
| `cancel` | Cancel anytime |
| `due_today` | Due today |
| `nofill_title` | Enjoy the full experience |
| `nofill_text` | No ads with Premium |
| `cta_upgrade` | Upgrade |
| `cta_go_ad_free` | Go ad-free |
| `cta_remove_ads` | Remove ads |
| `cta_try_premium` | Try Premium |
| `cta_offer_short` | Offer |
| `due_on` | Due %1$s |
| `renews_on` | Renews on %1$s |
| `today` | Today |
| `billed_today` | Billed Today |
| `days_free` | %1$s free |
| `free_badge` | %1$s Free |
| `n_trial` | %1$s free trial |
| `row_per_week` | Per week |
| `row_per_month` | Per month |
| `row_per_year` | Per year |
| `pay_week` | Weekly payment |
| `pay_month` | Monthly payment |
| `pay_year` | Yearly payment |
| `pay_` | One-time payment |
| `renews_week` | Renews weekly |
| `renews_month` | Renews monthly |
| `renews_year` | Renews yearly |
| `save` | Save %1$s% |
| `off` | %1$s% OFF |
| `off_word` | OFF |
| `no_payment` | No Payment Now |
| `no_payment_cancel` | No payment now, cancel anytime |
| `renew_cancel` | Auto-renewable, Cancel Anytime |
| `step_unlock` | Unlock your free trial |
| `step_remind` | Receive a reminder |
| `step_remind_desc` | We'll remind you before your trial ends |
| `step_start` | Start your subscription |
| `step_start_desc` | Your subscription activates on %1$s |
| `step_now` | Unlock all features today |
| `step_billed` | Billed today |
| `step_billed_desc` | %1$s, renews automatically |
| `step_cancel_desc` | Manage it in Google Play subscriptions |
| `features` | Features |
| `whats_included` | What's Included |
| `what_you_get` | What You Get |
| `free` | Free |
| `premium` | Premium |
| `pro` | Pro |
| `basic` | Basic |
| `limited` | Limited |
| `choose_plan` | Choose Your Plan |
| `limited_time` | Limited time |
| `limited_offer` | Limited Time Offer |
| `not_sure` | Not sure? Try for free |
| `f_fast` | Faster Processing |
| `f_all` | Unlock All Features |
| `f_ads` | Zero Ads. Zero Distractions. |
| `f_support` | 24/7 Customer Support |
| `f_ads_sub` | Focus on your files, not banners |
| `f_support_sub` | Contact us if you feel any difficulty |
| `trusted_by` | Trusted by |
| `users` | users |
| `rating` | %1$s rating |
| `reviews` | %1$s reviews |
| `trusted` | Trusted by millions of users worldwide |
| `downloads` | Downloads |
| `start_trial` | Start Your Trial |
| `card_title` | Premium |
| `card_body` | Unlock every feature and enjoy an ad-free experience. |
| `review_1` | Worth every penny. No ads and everything works faster now. |
| `review_2` | Premium unlocked all the tools I needed. Super easy to use! |
| `review_3` | I use it every day. Upgrading was the best decision. |
| `review_4` | Clean, fast and no interruptions. Highly recommend Premium. |
| `privacy` | Privacy Policy |
| `terms_link` | Terms of Use |
| `restore` | Restore |
| `grab` | Grab the Discount |
| `tap_exit` | Tap to Exit |
| `grand_sale` | Grand Sale |
| `black_friday` | Black Friday |
| `sale` | Sale |
| `christmas_offer` | Christmas Offer |
| `new_year_sale` | New Year Sale |
| `per` | per %1$s |
| `unit_week` | week |
| `unit_month` | month |
| `unit_year` | year |
| `intro_terms` | %1$s intro price for %2$s, then %3$s. |
| `special_offer` | We're offering a special discount |
| `special_discount` | Special Discount |
| `offering_a` | We're offering a |
| `short_time` | Short Time Discount |
| `biggest_deal` | Don't Miss Out The Biggest Deal |
| `expires_in` | This offer expires in |
| `offer_ends` | Exciting offer ends in |
| `time_left` | Time left |
| `grab_yours` | Grab Your Discount |
| `claim_offer` | Claim Special Offer |
| `claim_now` | Claim now |
| `unlock_now` | Unlock Now |
| `wait` | Wait! |
| `dont_leave` | Don't Leave |
| `dont_leave_yet` | Don't Leave yet! |
| `if_upgrade` | If you Upgrade Now! |
| `extra` | EXTRA |
| `discount` | Discount |
| `discount_word` | DISCOUNT! |
| `act_fast` | Act fast - this deal |
| `just` | Just |
| `hours` | Hours |
| `minutes` | Minutes |
| `seconds` | Seconds |
| `exclusive` | Exclusive Offer |
| `yearly_discount` | Yearly Discount |
| `before_you_go` | Wait, Before You Go! |
| `sure_exit` | Are you sure you want to exit ? |
| `exit` | Exit |
| `cancel_btn` | Cancel |
| `go_premium` | Go Premium |
| `unlock_premium` | Unlock Premium |
| `unlock_features` | Unlock Premium Features |
| `tired` | Tired of Ads ? |
| `stay_focused` | Stay Focused, |
| `go_ad_free` | Go Ad-Free |
| `ad_free_sub` | Enjoy distraction-free control and smoother performance. |
| `upgrade_clean` | Upgrade for a clean, ad-free experience. |
| `remove_ads` | Remove Ads |
| `lifetime_removal` | Lifetime Ad Removal |
| `once_forever` | One-time payment to permanently remove all ads. |
| `go_ads_free` | Go Ads Free |
| `no_ads` | No Ads |
| `watch_ad` | Watch Ad |
| `go_pro` | Go Pro |
| `rv_body` | You can either watch a video to use this feature or purchase a subscription. |
| `unlock_feature` | Unlock Premium features |
| `used_loved` | Used and loved by %1$s users |
| `full_access` | Enjoy full access. |
| `recurring` | Recurring billing. Cancel anytime |
| `seasonal_1212_headline` | Upgrade to Pro at a Great Price |
| `seasonal_1212_sale` | SALE |
| `seasonal_banner_christmas` | Christmas Special Offer |
| `seasonal_banner_claim` | Claim |
| `seasonal_black_friday_headline` | All Pro Features at Our Lowest Price |
| `seasonal_black_friday_subtitle` | Lowest Price of the Year |
| `seasonal_black_friday_title` | Black Friday |
| `seasonal_blessed_friday_headline` | Get Every Pro Feature for Less |
| `seasonal_blessed_friday_subtitle` | Biggest Sale of the Year |
| `seasonal_blessed_friday_title` | Blessed Friday |
| `seasonal_christmas_headline` | Give Yourself the Gift of Pro |
| `seasonal_christmas_subtitle` | Special Offer |
| `seasonal_christmas_title` | Christmas |
| `seasonal_ends_in` | ENDS IN |
| `seasonal_feature_1` | Unlimited Access |
| `seasonal_feature_2` | All Premium Features |
| `seasonal_feature_3` | All Future Updates |
| `seasonal_feature_4` | 100% No Ads |
| `seasonal_lifetime_note` | One-time payment. No subscription. |
| `seasonal_new_year_subtitle` | Start the Year Without Limits |
| `seasonal_new_year_title` | New Year Deal! |
| `seasonal_off` | OFF |
| `seasonal_paywall_bf_subtitle` | Our biggest deal of the year. Go Pro today |
| `seasonal_paywall_blackf_subtitle` | Doors open, prices drop. Go Pro now |
| `seasonal_paywall_1212_subtitle` | Double the savings. Go Pro today |
| `seasonal_paywall_ny_subtitle` | New year, no limits. Start it with Pro |
| `seasonal_paywall_ny_title` | Happy New Year |
| `seasonal_paywall_xmas_subtitle` | Unwrap Pro at a holiday price |
| `seasonal_paywall_xmas_title` | Merry Christmas |
| `seasonal_per_month` | / Month |
| `seasonal_per_week` | / Week |
| `seasonal_per_year` | / Year |
| `seasonal_privacy` | Privacy Policy |
| `seasonal_renew_note` | Auto-renewable. Cancel anytime, at least 24 hours before renewal. |
| `seasonal_terms` | Terms of Use |
| `seasonal_unlock_cta` | UNLOCK %1$d% OFF |
| `seasonal_premium_label` | Premium |
| `seasonal_bf_noir_subtitle` | Our biggest deal of the year on Pro |
| `seasonal_limited_time` | Limited time |
| `seasonal_bf_sale_title` | Black Friday Sale |
| `seasonal_bf_neon_subtitle` | Every Pro feature, no ads |
| `seasonal_bf_ends_in` | Black Friday ends in |
| `seasonal_hours` | Hours |
| `seasonal_minutes` | Minutes |
| `seasonal_seconds` | Seconds |
| `seasonal_bf_countdown_subtitle` | Do more, anywhere, without ads |
| `seasonal_offer_ends_in` | Offer ends in |
| `seasonal_grab_cta` | Grab the Discount |
| `seasonal_plan_week` | Per week |
| `seasonal_plan_month` | Per month |
| `seasonal_plan_year` | Per year |
| `seasonal_plan_lifetime` | One-time |
| `seasonal_new_year_short` | New Year |
| `ra_go_ads_free` | Go Ads Free |
| `ra_no_ads` | No Ads |
| `ra_forever` | Forever |
| `ra_lifetime` | Lifetime |
| `ra_subtitle` | Enjoy every feature with zero interruptions |
| `ra_subtitle_one_time` | Remove them all with one payment |
| `ra_one_time_note` | One-time payment. No subscription. |
| `ra_price_separator` | · |
| `exit_title_1` | Wait! Don't Leave Yet! |
| `exit_title_2` | Before You Go… |
| `exit_subtitle_1` | Don't Miss Out… |
| `exit_subtitle_2` | This offer is only for you. |
| `exit_tag` | We're offering a special discount. |
| `exit_renewal` | First period discount, then %1$s/%2$s. Auto renewable. Cancel anytime. |
| `rating_title_1` | Enjoying the app? |
| `rating_title_2` | How was your experience? |
| `rating_subtitle_1` | Tap a star to rate us. |
| `rating_subtitle_2` | Your feedback helps us improve. |
| `rating_cancel` | Cancel |
| `rating_exit` | Exit |
| `rating_feedback` | Feedback |
| `rating_rate_us` | Rate us |
| `rating_stars_description` | Rate %1$d of 5 stars |
| `qr_rate_loving` | Loving the Experience? |
| `qr_rate_best` | The best we can get |
| `qr_exit_title` | Do you want to Exit? |
| `qr_exit_body` | Are you sure you want to exit this app? |
| `qr_pro_title` | Go Premium |
| `qr_pro_text` | No ads, all features & more |
| `qr_pro_upgrade` | Upgrade Now |

</details>
