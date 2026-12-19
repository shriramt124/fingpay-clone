# Fingpay homepage clone

A Next.js (App Router, TypeScript) clone of the Fingpay homepage at <https://www.fingpay.co.in/>.
It reuses the live site's copy, layout, colors, fonts, images, videos, logos and popup flows.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## What is included

- Header with announcement bar and logo
- Hero with autoplaying video, stat cards and partner logo marquee
- Industry tabs with product tabs, videos and product logo strips
- Financial API solutions tabs
- Partner video, featured quote and testimonial cards
- Media flip cards
- About, problems carousel, banking partners, impact stats and leadership team
- Ecosystem tabs (Client, Employee, CSR Partner)
- Footer with contact details, social links and external policy links
- "Get In Touch" contact dialog and "Developer sections" dialog

The contact form is front-end only. It validates input and shows a success message, but it does not send data to a backend.

## Content and assets

- `src/lib/fingpay.ts` – all homepage content, links and asset paths
- `src/components/*` – page sections and dialogs
- `src/app/page.tsx` – homepage assembly
- `src/app/globals.css` – full stylesheet and responsive layout
- `public/wp-content/uploads/*` – media downloaded from the live site

External policy, careers and social links point to the live Fingpay website.
