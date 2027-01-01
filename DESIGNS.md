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

## All settings

| Setting | Goes in | Values | What it does |
|---|---|---|---|
| `accent` | `vars` | `#RRGGBB` | Main colour. Button, switch and ticks |
| `accent_end` | `vars` | `#RRGGBB` | Button end colour. Second colour of a two-colour button |
| `on_accent` | `vars` | `#RRGGBB` | Button text colour. Black or white is picked for you when you leave it out |
| `background` | `vars` | `#RRGGBB` | Background. Also replaces a painted background. The text turns light or dark to stay readable |
| `text` | `vars` | `#RRGGBB` | Text colour |
| `muted` | `vars` | `#RRGGBB` | Small text colour |
| `badge` | `vars` | `#RRGGBB` | Badge colour. "Save 84%" and "3 days free" |
| `plan_selector` | `vars` | `toggle`, `switch`, `list`, `cards`, `pills`, `social`, `calm`, `purple`, `compact` | Plan selector. How the user picks a plan |
| `max_plans` | `vars` | number, about 1 to 4 | Most plans shown. 2 by default |
| `title_size` | `vars` | number, about 14 to 40 | Title size |
| `cta_height` | `vars` | number, about 40 to 80 | Button height |
| `cta_radius` | `vars` | number, about 0 to 40 | Button corners. 0 is square |
| `cta_text_size` | `vars` | number, about 12 to 26 | Button text size |
| `cta_animation` | `vars` | `board`, `shimmer`, `pulse`, `shake`, `slide`, `sway`, `wobble`, `none` | Button animation |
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
| `hide_toggle` | `vars` | `true`, `false` | Hide the trial switch |
| `full_screen_click` | `vars` | `true`, `false` | A tap anywhere buys |
| `hero` | `vars` | link in this repo | Picture. A picture, a Lottie .json or a .webm video |
| `hero_height` | `vars` | number, about 80 to 420 | Picture height |
| `background_image` | `vars` | link in this repo | Background picture |
| `show_restore` | `vars` | `true`, `false` | Restore link |
| `terms_url` | `vars` | text | Terms link |
| `privacy_url` | `vars` | text | Privacy link |
| `benefits_icon` | `vars` | `tick`, `mark`, `own`, `chip` | Benefit icons |
| `title` | `texts`.en | text | Title. *word* is coloured, [word] becomes a pill |
| `cta` | `texts`.en | text | Button text |
| `cta_offer` | `texts`.en | text | Discount button text. For seasonal designs |
| `body` | `texts`.en | text | Second line |
| `title_key` | `vars` | text | Built-in title. A translated text by its name: special_discount, limited_offer, exclusive, go_pro, unlock_premium, remove_ads |
| `cta_key` | `vars` | text | Built-in button text. seasonal_banner_claim, claim_now, unlock_now, go_premium, cta_upgrade, cta_remove_ads, cta_try_premium |
| `show_body` | `vars` | `true`, `false` | Show the second line. Shown by itself when a tap opens a paywall |
| `show_price` | `vars` | `true`, `false` | Show the price. Always shown when a tap buys |
| `show_terms` | `vars` | `true`, `false` | Show "Cancel anytime". Always shown when a tap buys |
| `show_discount` | `vars` | `true`, `false` | Show the saving. Needs a lower first price in Play |
| `show_close` | `vars` | `true`, `false` | Close button |
| `close_circle_color` | `vars` | `#RRGGBB` | Close circle colour |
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
| `features` | `data` | list | Features, one per line |

More, for finer work:

- `data.features`: a list of texts, or of `{ "text", "icon", "icon_url", "sub", "free_value": "yes|no|limited", "free_text", "pro_text" }`. Icons: `all`, `ads`, `fast`, `support`, `crown`, `shield`, `star`, `lock`, `bell`, `card`, `sparkle`, `infinity`.
- `data.slides`: `[{ "image", "image_light", "title" }]` for designs with moving pictures. `slide_ms` sets the pace.
- `data.rating`, `data.reviews_count`, `data.downloads`, `data.reviews` (`[{ "title", "text", "name" }]`): only true ones.
- `cta_margin_top`, `cta_margin_bottom`, `close_size`, `close_top`, `close_side`, `close_circle_color`, `background_scrim` (0 to 1), `hero_bleed`, `hero_light`, `plan_name`, `plan_description`, `tags`, `free_vs_paid`, `benefits_no_trial`.
- More colours: `surface`, `border`, `selected`, `badge_text`, `check`, `cross`, `card`, `row`, `sheet`, `toggle`, `track`, `title_start`, `title_end`.
- `data.top` and `data.bottom`: the whole screen as a list of blocks, as in layout 9 of the old SDK. Copy the lists from a design's `index.html` and rearrange them.
- `texts` takes every language: `{ "en": { "title": "..." }, "ar": { "title": "..." } }`. Languages you leave out keep the built-in text (27 languages).

## Banners, cards and floating timers

They are part of a screen instead of opening over it. In app 102 the places are `home_banner`, `settings_card` and `home_timer` (floating); each stays empty until Remote Config names a design for it.

- **A tap buys** the plan at once. The banner then always shows its price and terms. To open a paywall instead: `"actions": { "buy": "page:main" }`.
- It shows only when Play has a price for its plan, and only to people who do not own it. After a close (`show_close`) it stays away until the app starts again.
- `"display"` works as on a paywall: `3` skips three starts of the screen and shows on the fourth.
- A floating timer also takes `"scale": 0.8`, `"position": "bottom_end"` and `"margin": 144` (space to the edge, in dp; leave it out and the app keeps the timer clear of its own buttons) next to `url`.
- `timer_end` is `close` here: the banner goes away with its clock. `restart` and `stay` keep it. The clock starts again each time the app starts.
- `cta_animation` can be `pulse` or `shimmer`. `tile`, `tile_text` and `tile_sep` colour the clock.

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
