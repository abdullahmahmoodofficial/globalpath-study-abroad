# GlobalPath Study Abroad

Website **#26 of the 100 Websites Challenge** — a complete, professional
website for a study abroad consultancy in Lahore, Pakistan.

Built by **Abdullah Mahmood**.

## What it is

A six-page consultancy website for **GlobalPath Study Abroad**:

- **Home** (`index.html`) — hero with free first counseling, 12
  countries and visa guidance, why the consultancy, popular
  destinations preview, testimonials
- **Universities** (`universities.html`) — searchable list of 8
  destinations (UK, USA, Canada, Australia, Germany, Turkey,
  Malaysia, China) with country + tuition-budget filters, example
  universities and typical tuition ranges (flagged as estimates)
- **Services** (`services.html`) — counseling (first session free,
  then Rs. 2,000), university applications (Rs. 5,000 per
  university), visa guidance (Rs. 10,000), IELTS / PTE test prep
  (Rs. 25,000), scholarship guidance (Rs. 5,000), pre-departure
  support (Rs. 7,500) — with a filter by category
- **Booking** (`booking.html`) — three clear steps: pick destination
  & service, choose counselor, date & time, then confirm. The
  estimated cost updates live; a confirmed booking gets a reference
  like `GP-XXXXXX` and a one-tap WhatsApp confirmation
- **About** (`about.html`) — Ayesha Rahman (Head Counselor, UK &
  Australia), Bilal Ahmed (USA & Canada), Sara Malik (Scholarships
  & Test Prep); study packages — Essential Rs. 15,000, Complete
  Rs. 35,000, Premium Rs. 60,000 (one-time); success stories
  (4.8★ from 640+ students) and FAQs
- **Contact** (`contact.html`) — Office 12, 2nd Floor, Main
  Boulevard, Johar Town, Lahore. Mon–Thu & Sat 9:00 AM – 7:00 PM,
  Fri 9:00 AM – 1:00 PM and 3:00 PM – 7:00 PM, Sun closed.
  Phone 0300 987 6543, info@globalpath.pk, Google Maps directions,
  and a message form

## How to run locally

No build step and no backend. Any static server works:

```bash
# Option 1 — Python (from this folder)
python3 -m http.server 8000
# then open http://localhost:8000

# Option 2 — just open index.html in a browser
```

Google Fonts (Manrope + Sora) load from fonts.googleapis.com; the site
falls back to system fonts offline.

## Project structure

```text
.
├── index.html            # Home
├── universities.html     # University/destination search + filters
├── services.html         # Services & prices, with category filter
├── booking.html          # Booking steps, live cost, reference + WhatsApp
├── about.html            # Counselors, packages, success stories, FAQs
├── contact.html          # Hours, location, message form
├── assets/
│   ├── css/
│   │   └── style.css     # All styles (responsive, light + dark)
│   ├── js/
│   │   └── script.js     # Menu, university search + filters, service
│   │                     # filter, booking form + live estimate +
│   │                     # reference + WhatsApp, FAQ, hours highlight,
│   │                     # open/closed badge
│   └── img/
│       ├── img-01.jpg    # Hero — graduates celebrating
│       ├── img-02.jpg    # Counseling session
│       ├── img-03.jpg    # Students studying together
│       ├── img-04.jpg    # Student at the airport
│       ├── img-05.jpg    # Students on campus
│       └── img-06.jpg    # Students on a campus path
├── README.md
└── .gitignore
```

## Notes

- Bookings are front-end only: the form validates the required fields
  and shows an on-page confirmation. There is no server or database.
- Prices, counselors, hours and contact details are placeholder
  content written for this challenge website — please update them
  here if the consultancy changes them.
- Tuition figures are typical estimates for planning only; university
  names are examples of popular choices, not a partnership list.
  No visa or admission outcome is guaranteed anywhere on the site.
- The hero "Open Now" badge is time-aware: it reads the visitor's
  clock against the opening hours above.

## Challenge

This is website #26 in Abdullah Mahmood's **100 Websites Challenge**
— one professional business website at a time, following the
"Top 100 Business Website Ideas for Pakistan" list.
