# VEYORA Properties

VEYORA Properties is a premium real-estate platform for discovering curated homes across Dubai, London, Lagos, Los Angeles, Barcelona, Paris and Austin. Built to look and feel like a real brokerage site — clean, fast, and ready for private viewings.

Live site: https://veyora-properties.vercel.app

## What it does

- 8 handpicked listings covering villas, apartments, townhouses and family homes
- Each property has 6 photos (exterior, living room, kitchen, bedroom, bathroom, key feature), specs, floorplan, amenities and location details
- Prices shown in the correct local currency (AED, GBP, EUR, NGN, USD)
- Save favourites, compare up to 3 properties side-by-side, see recently viewed
- Search by city, area or reference ID, plus filters for buy/rent, type, location, price, bedrooms, bathrooms and availability
- Enquiry by WhatsApp, phone, email or viewing request form

## Tech stack

React 18 + React Router 6 + Vite 5. Styling is plain CSS with design tokens, no heavy UI framework. Icons from Lucide.

## Getting started

Requires Node 18+.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
```

## Project layout

```
public/
  logo.svg, favicon.svg
  images/properties/vey-001/ ... vey-008/   # 6 images per property
src/
  components/    # Navbar, Footer, PropertyCard, Gallery, Slider, etc.
  pages/         # Home, Properties, PropertyDetails, Buy, Rent, About, Contact
  context/       # Favorites, Compare, RecentlyViewed, Theme
  data/          # properties.js (8 listings), contactConfig.js
  styles/        # variables.css, global.css, responsive.css
  utils/         # formatPrice, contactLinks
```

## Configuration

All contact details are in one place:

`src/data/contactConfig.js`

```js
phoneDisplay: '+234 913 279 8151'
email: 'alameenahmed588@gmail.com'
formEndpoint: 'https://formspree.io/f/mayvlkqw'
```

Change the numbers there and the WhatsApp / call / email links update everywhere. No hardcoded contacts in components.

## Deployment

The project is set up for Vercel:

- Build command: `npm run build`
- Output directory: `dist`
- SPA routing: rewrite all routes to `/index.html`

Push to `main` and Vercel deploys automatically.

## Notes

- Images use `loading="lazy"` and explicit dimensions for performance
- Theme respects system light/dark preference
- Layout is fully responsive — 4 columns on desktop, 2 on tablet/mobile, 1 on small phones, no horizontal scroll
- Content in `properties.js` is curated sample data. Replace with verified inventory when going live.

---

VEYORA Properties — A better place to belong.
