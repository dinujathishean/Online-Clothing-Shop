# StyleHub — Online Clothing Shop

A modern, responsive **online clothing store** built with HTML, CSS, and vanilla JavaScript. Browse men's, women's, and accessory collections, filter by category, and manage a persistent shopping cart.

**Live demo:** Open `index.html` in your browser or deploy to GitHub Pages / Vercel.

**Author:** [Dinuja Thishean](https://github.com/dinujathishean)

---

## Features

- Product catalog with **12 clothing items** across 3 categories
- **Category filters** — All, Men, Women, Accessories
- **Shopping cart** with add, remove, and quantity controls
- **Persistent cart** using `localStorage`
- **Slide-out cart panel** with order total (LKR)
- Responsive layout for mobile, tablet, and desktop
- Demo checkout flow (no real payments)
- Clean, minimal e-commerce UI

---

## Tech Stack

| Layer      | Technology        |
|-----------|-------------------|
| Markup    | HTML5             |
| Styling   | CSS3 (Flexbox, Grid) |
| Logic     | JavaScript (ES6+) |
| Storage   | localStorage      |
| Icons     | Font Awesome 6    |
| Fonts     | Google Fonts (Inter) |

---

## Project Structure

```
Online-Clothing-Shop/
├── index.html          # Main shop page
├── css/
│   └── style.css       # Styles
├── js/
│   ├── main.js         # Cart, filters, UI logic
│   └── products.js     # Product catalog data
├── assets/
│   └── favicon.svg
├── README.md
└── LICENSE
```

---

## Getting Started

### Option 1 — Open directly

1. Clone the repository:
   ```bash
   git clone https://github.com/dinujathishean/Online-Clothing-Shop.git
   cd Online-Clothing-Shop
   ```
2. Open `index.html` in your web browser.

### Option 2 — Local server (recommended)

```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .
```

Then visit `http://localhost:8080`.

---

## Deployment

### GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Source: **main** branch, folder **/ (root)**.
4. Save — your site will be live at `https://dinujathishean.github.io/Online-Clothing-Shop/`.

### Vercel / Netlify

Import the repository and deploy as a **static site** (no build command needed).

---

## Future Improvements

- [ ] Connect to a backend API (Node.js / Spring Boot)
- [ ] User authentication and order history
- [ ] Product search and size/color variants
- [ ] Real payment integration (Stripe / PayHere)
- [ ] Admin panel for inventory management
- [ ] Product images instead of color placeholders

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Contact

**Dinuja Thishean**  
- GitHub: [@dinujathishean](https://github.com/dinujathishean)  
- Email: dinujathishean@gmail.com
