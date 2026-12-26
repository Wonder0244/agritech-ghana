# AgriTech Ghana demo website

## Run it
1. Download and extract `agritech-ghana-website.zip`.
2. Open `index.html` in a modern browser.
3. No build tools or installation are required.

## Included features
- Responsive landing page and produce marketplace
- Search by produce, farmer, description or location
- Category and location filters; price/name sorting
- Farmer listing form with basic validation
- Listings persist in the current browser using localStorage
- Contact farmer opens WhatsApp with a pre-filled enquiry
- Mobile navigation and responsive layout

## Important: demo vs production
This is a working front-end prototype. It does not yet have shared cloud data, real farmer/customer accounts, admin moderation, delivery management, or payment processing. Listings are stored only in the browser/device where they are created. To launch publicly, connect it to a backend/database (for example Firebase or Supabase), add authentication and server-side validation, and integrate a payment provider such as a suitable Ghana-supported mobile-money gateway. Do not collect payment credentials directly in this static website.

## Customise
- Edit sample products in `script.js` (`initialProducts`).
- Change colours and layout in `style.css`.
- Change page sections and form fields in `index.html`.
