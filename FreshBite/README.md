# FreshBite — Online Food Ordering Website 🍴

A complete, production-ready, multi-page online food ordering website built using **only HTML5, CSS3, and vanilla JavaScript**. No frameworks, no build tools, no backend, no database — all data is stored in the browser via `localStorage`.

> Built for the Web Development Internship.

## Features

- **Multi-page site** — Home, Restaurants, Menu, Product Details, Cart, Checkout, Login/Register, Profile, About, Contact
- **Responsive design** — desktop, tablet, and mobile layouts with a mobile navigation drawer
- **Premium UI** — glassmorphism header, smooth animations, hover effects, loading spinner, scroll-reveal, floating hero elements
- **Restaurant listing** — search, filter by cuisine / rating / price / delivery, sort options
- **Menu** — category pills, search, dietary (veg/non-veg), price range slider, rating filter, offers-only toggle, sorting
- **Product details** — image gallery with thumbnails, quantity selector, add to cart, wishlist, tabs (description, reviews, restaurant), related dishes, submit-a-review
- **Shopping cart** — add / remove / increase / decrease quantity, live price calculation, coupon codes
- **Coupons** — `FRESH10`, `FRESH20`, `FLAT50`, `WELCOME` (with minimum-order validation)
- **Checkout** — delivery details form with validation, delivery time slot selection, payment method selection (card / UPI / COD), order summary
- **Simulated payment** — realistic processing delay before order confirmation
- **Order tracking** — live progress bar with animated status steps (Confirmed → Preparing → Out for Delivery → Delivered)
- **Wishlist** — save / unsave dishes, dedicated wishlist view in profile
- **Customer reviews & ratings** — pre-seeded reviews plus user-submitted reviews
- **Auth** — register, login, logout, change password, edit profile (name, phone, address) — all via localStorage
- **User profile** — orders history with re-track, wishlist, profile details, security
- **Form validation** — inline errors for email, phone, pincode, required fields
- **Smooth scrolling**, **mobile navigation**, **footer with social links and newsletter**
- **Toast notifications**

## Tech Stack

| Layer    | Technology         |
| -------- | ------------------ |
| Markup   | HTML5 (semantic)   |
| Styles   | CSS3 (custom design system, no Tailwind/Bootstrap) |
| Logic    | Vanilla JavaScript (ES6+) |
| Storage  | `localStorage`     |

## Project Structure

```
FreshBite/
├── index.html          # Home page
├── restaurants.html    # Restaurant listing + filters
├── menu.html           # Food menu + filters
├── product.html        # Product / dish details
├── cart.html           # Shopping cart + coupons
├── checkout.html       # Checkout + order tracking
├── login.html          # Login / Register
├── profile.html        # User profile, orders, wishlist
├── about.html          # About us
├── contact.html        # Contact form + FAQ
├── css/
│   └── style.css       # All styles
├── js/
│   ├── script.js       # Data, utils, cart/wishlist/auth/orders, shared UI
│   └── cart.js         # Cart, checkout, tracking, profile rendering
├── images/             # (image assets folder)
└── README.md
```

## Getting Started

This is a fully static site — no installation or build step required.

1. Clone or download the repository.
2. Open `index.html` in any modern browser.

Or serve it locally (optional):

```bash
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

The project is deployable on any static host:

- **GitHub Pages** — push to a repo, enable Pages on the `main` branch.
- **Netlify** — drag-and-drop the `FreshBite` folder, or connect the repo.
- **Vercel** — import the repo; no build command needed.

No environment variables or server configuration required.

## Coupon Codes

| Code      | Discount          | Min Order |
| --------- | ----------------- | --------- |
| `FRESH10` | 10% off           | ₹200      |
| `FRESH20` | 20% off           | ₹500      |
| `FLAT50`  | ₹50 off           | ₹250      |
| `WELCOME` | ₹75 off           | ₹300      |

## Notes

- All food items, restaurants, reviews, users, carts, and orders are stored in the browser using `localStorage`. Clearing browser data resets everything.
- Payment is **simulated** — no real transactions occur.
- Order tracking is **simulated** and progresses automatically for demonstration.
- Food imagery is loaded from Pexels (free stock photos) via direct URLs.

## License

This project is created for educational purposes as part of a Web Development Internship. Free to use and modify.
