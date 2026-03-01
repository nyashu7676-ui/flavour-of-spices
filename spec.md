# Specification

## Summary
**Goal:** Build a 4-page lead generation website for "Flavour of Spices," a local cafe in Surathkal, Mangaluru, with dark/gold theme, menu display, table reservation, contact form, and mobile conversion features.

**Planned changes:**
- Apply dark background with gold accent theme site-wide; responsive header with brand name, nav links (Home, Menu, About, Contact), clickable phone number, and mobile hamburger menu
- **Home page:** Hero section (food banner image, headline, subtext, 3 CTA buttons: Call Now, Order on WhatsApp, Book a Table); Trust section (4.6★, 64+ reviews, ₹200–400, hours); Popular Categories grid (6 categories with View Full Menu links); Why Choose Us (5 points); 5 hardcoded Google Reviews; Final CTA section
- **Menu page:** 14 food categories (Pizza, Chinese Starters, Continental Starters, Fried Rice, Noodles, Pasta, Burgers, Wraps, Shakes, Mojitos, Ice Tea, Fresh Juice, Luss Sip, Fizzy Drinks) with sticky/scrollable category tabs; each item shows name, price, veg/non-veg badge (green/red), and WhatsApp order button
- **About page:** Story, mission, local focus (NITK/Mangaluru), cafe interior photo placeholders, owner message section
- **Contact page:** Clickable tel: link, WhatsApp button, Google Maps embed (Surathkal 575014), address, business hours (11 AM–11 PM Daily), contact form (Name, Phone, Message) stored in backend
- **Reserve a Table:** Modal/section with fields (Name, Phone, Date, Time, Guests), triggered from Home CTAs, submissions stored in backend with success confirmation
- Sticky mobile bottom bar (Call Now + WhatsApp) visible on mobile only; floating WhatsApp button (bottom-right) on all pages/viewports
- SEO meta tags (title, description, keywords) per page; LocalBusiness JSON-LD schema on Home page; descriptive alt tags on all food images
- Backend endpoints to store contact form submissions and table reservations

**User-visible outcome:** Visitors can browse the cafe's menu, read about the cafe, make table reservations, submit contact enquiries, and quickly call or WhatsApp the cafe from any page — all within a polished dark/gold themed website optimized for local search.
