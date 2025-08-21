## Hotel Website UI

Simple, static hotel booking website built with HTML, CSS, and vanilla JavaScript. It demonstrates a basic booking flow, price calculation, and a printable receipt, with content primarily in Thai.

### Features
- **Landing page**: Hero, room highlights, and image gallery slider.
- **Responsive navigation**: Accessible hamburger menu (`js/nav.js`).
- **Booking form**: Room preview, dynamic price calculation, and extras selection (`js/script.js`).
- **Receipt page**: Displays booking details, VAT calculation (7%), random booking reference and tax ID, and print support (`js/receipt-script.js`).
- **Contact form**: Client-side validation and confirmation message (`js/Roomcustomer.js`).

### Pages
- `index.html`: Home/landing page with gallery.
- `Booking.html`: Booking form with live room preview and total calculation.
- `receipt.html`: Printable receipt populated from URL parameters.
- `reservation.html`: Legacy/alternate script scaffold (not required in the main flow).
- `contact.html`: Contact form with validation.
- `Roomcustomer.html`: Room/customer page.

### Project structure
```text
hotel-website-ui/
  index.html
  Booking.html
  receipt.html
  reservation.html
  contact.html
  Roomcustomer.html
  css/
    *.css
  js/
    script.js            # Booking form logic: preview, pricing, submission
    nav.js               # Responsive menu
    receipt-script.js    # Receipt population, VAT, print
    reservation-script.js# Legacy/alternate receipt logic
    Roomcustomer.js      # Contact form validation
```

### How it works
1. Open `Booking.html`.
2. Select room type, dates, number of rooms/guests, and optional extras.
3. The preview and total update automatically.
4. Click submit to navigate to `receipt.html` with the booking details passed via URL parameters.
5. On `receipt.html`, totals and VAT are recalculated and displayed. Use Print to save/print the receipt.

### Run locally
- Easiest: open `index.html` (or `Booking.html`) directly in your browser.
- With a local server:
  - VS Code: use the Live Server extension.
  - Python 3: `python -m http.server 5500`
  - Node.js: `npx serve .`
  Then visit `http://localhost:5500` (or the URL shown).

### Key scripts
- `js/script.js`
  - Maps room types to images, descriptions, and prices.
  - Calculates nights from check-in/out.
  - Computes totals including optional extras (เตียงเสริม, อาหารเช้า).
  - Builds a query-string URL to `receipt.html` on submit.
- `js/receipt-script.js`
  - Parses URL parameters, renders booking and pricing, computes VAT (7%).
  - Generates a random booking reference and 13-digit tax ID.
  - Supports printing.
- `js/nav.js`
  - Accessible menu toggle: click, outside click, and Escape key close.
- `js/Roomcustomer.js`
  - Contact form validation (name, email, message) with simple regex.

### Customization
- **Prices and room info**: Update the `roomDetails` and `priceMap` in `js/script.js`.
- **VAT rate**: Change the `vatRate` in `js/receipt-script.js`.
- **Extras and pricing**: Edit `itemPrices` in both `js/script.js` and `js/receipt-script.js`.

### Notes and limitations
- This is a frontend-only demo: no database or server-side storage.
- Booking reference and tax ID are randomly generated on the client.
- Values are passed via URL parameters; do not use as-is for production.
- Some labels/content are Thai; currency displayed is Baht (บาท).
- There are two receipt-related scripts; the active one for the main flow is `js/receipt-script.js`.

### Browser support
Modern browsers (Chrome, Edge, Firefox, Safari). Internet Explorer is not supported.

### License
This sample code is for learning and demo purposes. Adapt as needed for your project.


