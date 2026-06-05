# FILL.md — Make a new pet-grooming site in ~15 minutes

You only ever edit **one file**: `js/data.js`. Never touch the HTML/CSS/JS.

> **Theme variant: PET GROOMING (warm / friendly).** Same system as the other
> templates, but grooming is **priced by pet size**, so the Services page uses a
> pricing matrix instead of a flat list.

---

## 1. From the Google Maps listing → data.js

| Google Maps card                | Edit this in `data.js`                       |
|---------------------------------|----------------------------------------------|
| Business name                   | `business.name`                              |
| Category ("Pet groomer")        | `business.type`                              |
| Star rating (4.9)               | `business.rating`                            |
| Review count (214)              | `business.reviewCount`                       |
| Phone                           | `business.phone` **and** `business.phoneTel` |
| Address                         | `business.address`                           |
| Pin location                    | `business.lat` / `business.lng`              |
| Opening hours                   | `hours[]`                                     |
| Reviews                         | `reviews[]`                                   |

- `phone` = what people see `"(503) 555-0163"`; `phoneTel` = digits only with
  country code `"+15035550163"` (powers tap-to-call).
- `lat`/`lng`: right-click the map pin → click the numbers to copy.

---

## 2. Brand color

```js
theme: {
  brand:     "#3FA796",   // soft teal (default) — buttons, links, highlights
  brandDark: "#2E7E70",   // darker teal for hovers
  accent:    "#E89B7B",   // warm coral — playful accents
}
```
Want a coral-led look instead? Try `brand:"#E0805F"`, `brandDark:"#C2613F"`,
`accent:"#3FA796"`.

---

## 3. Pricing — the size-based matrix (THE key part)

Pricing has **two pieces**: the pet-size **columns** and the service **rows**.

### Columns — pet sizes
```js
petSizes: [
  { key:"small",  label:"Small",   note:"up to 15 lb" },
  { key:"medium", label:"Medium",  note:"16–40 lb"    },
  { key:"large",  label:"Large",   note:"41–70 lb"    },
  { key:"xlarge", label:"X-Large", note:"70+ lb"      },
],
```

### Rows — services, with a price per size
Each service's `prices` keys MUST match the `key`s above. Use `"—"` if a service
isn't offered for a size.
```js
services: [
  { name:"Full Groom", desc:"Bath, full haircut, nails, ears.",
    prices:{ small:"$55", medium:"$70", large:"$90", xlarge:"$110" } },
],
```
This renders as a **table on desktop** and **stacked cards on mobile**
automatically. The `priceDisclaimer` line shows under the table — keep the
"final quote on arrival" wording so prices stay flexible.

### Add-ons (simple flat prices)
```js
addons: [ { name:"Teeth Brushing", price:"$10" }, ... ],
```

---

## 4. Before / After (the emotional hook)

Pairs of photos — the home page's biggest selling point:
```js
beforeAfter: [
  { before:"img/ba-1-before.jpg", after:"img/ba-1-after.jpg", caption:"Bella · Full Groom" },
],
```
Drop the client's real before/after pairs into `/img` and update the paths. Same
pet in both photos = maximum "aww".

`petsWeGroom[]` powers the "Pets we groom" chips (icons: `dog · cat · paw ·
scissors · heart`).

---

## 5. About / Meet the Groomer

This page replaces a staff roster — it's trust-focused:
```js
about: {
  image:"img/about.jpg",
  heading:"…", body:["…","…"],
  groomer:{ name:"Sam Rivera", role:"Owner & Certified Master Groomer", quote:"…" },
  handling:"Low-stress handling…",        // shown as a "Gentle handling" card
  products:"We use gentle, pet-safe…",     // shown as a "Safe products" card
  certifications:["Certified Master Groomer (NDGAA)", "Fully insured & bonded", …],
}
```
The `trust[]` strip (years, # pets, insured, dogs&cats) also appears on About.

---

## 6. Photos

- `hero.image` → wide happy-pet/grooming photo (1600×1000+) → `img/hero.jpg`
- `about.image` → groomer/pet photo → `img/about.jpg`
- `gallery[]` → "Happy Pets" photos → `img/gallery-*.jpg` (with captions)
- `beforeAfter[]` → before/after pairs → `img/ba-*-before.jpg` / `*-after.jpg`

JPG/PNG/WEBP all work. Keep filenames to skip editing paths.

---

## 7. The booking form (works with NO server)

The form collects: owner name/phone/email + **pet name, dog/cat, breed, size,
service, date, time, and notes** (temperament/special needs).

### Option A — Email app (default)
Leave `business.formEndpoint: ""`. On submit, the visitor's email app opens
pre-filled, addressed to `business.email`.

### Option B — Bookings land in the inbox automatically (recommended)
1. **https://formspree.io** → free → New form → copy the endpoint URL.
2. Paste into `business.formEndpoint`.
3. Submit one test from the live site to verify.

> Set `business.bookingLink` to an external booking system URL (e.g. Gingr,
> MoeGo, Square) and every "Book a Groom" button points there instead.

The **Time** dropdown auto-hides slots already past for "today" using the
visitor's own local time (tune lead time with `booking.minLeadMinutes`).

---

## 8. Final check
- [ ] Name, type, phone (both fields), address, hours correct
- [ ] Brand color set
- [ ] Pet sizes + every service price filled (use "—" where N/A)
- [ ] Add-ons, disclaimer reviewed
- [ ] Before/after pairs + gallery photos swapped (or placeholders kept for the demo)
- [ ] About: groomer bio, quote, certifications, handling, products
- [ ] 3 real reviews pasted in
- [ ] Booking delivery set (Formspree or email)
- [ ] Open every page; on a **phone** check the pricing table becomes cards

Then see **DEPLOY.md** to publish.
