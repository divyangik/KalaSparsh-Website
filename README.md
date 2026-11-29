# KalaSparsh — React multi-page store

Vite + React + React Router + GSAP + Lenis.

## Pages (routes)
| URL | File |
|---|---|
| `/` | `src/pages/Home.jsx` |
| `/shop`, `/shop/:cat` (lippan, pipe, diwali, fur, accessories; accessories also `?type=khan-earrings|khan-necklace|paithani-earrings|pipe-accessories`) | `src/pages/Shop.jsx` |
| `/product/:id` | `src/pages/ProductDetail.jsx` |
| `/collections` | `src/pages/Collections.jsx` |
| `/about` | `src/pages/About.jsx` |
| `/custom` | `src/pages/Custom.jsx` |
| `/faq` | `src/pages/Faq.jsx` |
| `/contact` | `src/pages/Contact.jsx` |

## Where to edit
- Products, prices, FAQs, WhatsApp number: `src/data/products.js`
- Images: `public/images/` (current ones are generated placeholders — replace with real photos using the SAME file names)
- Cart + WhatsApp checkout: `src/context/CartContext.jsx`
- Colours / fonts: `src/styles/global.css` (`:root` variables)

## Commands
```
npm install
npm run dev      # development
npm run build    # production build -> dist/
```
