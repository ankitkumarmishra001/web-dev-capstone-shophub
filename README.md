# shopHub – E-Commerce Platform

> React (Vite) · Tailwind CSS · Redux Toolkit · React Router · Fetch API

---

## ▶ How to Run Locally

```bash
npm install
npm run dev
```
Open → http://localhost:5173

---

## 🖼 How to Change Product Images

Open **`src/data/products.js`** and find the product you want to update.
Change the `image` field to any of these:

```js
// Option A – paste any image URL from the internet
image: "https://i.imgur.com/abc123.jpg"

// Option B – save your image in public/images/ folder, then:
image: "/images/headphones.jpg"
```

Save the file → the browser auto-refreshes.

---

## 🌐 Where is the Fetch API?

**File:** `src/hooks/useFetchProducts.js`

This hook calls the **FakeStore API** (`https://fakestoreapi.com/products`),
converts the response to our app's format, and returns:
- `products` – the fetched array
- `loading`  – true while request is running
- `error`    – error message if something goes wrong (falls back to local data)

**Used in:** `src/pages/HomePage.jsx`

To switch to a different API, change `API_URL` and update `mapToOurFormat()`.

---

## 🚀 How to Deploy on Vercel

### Method 1 – GitHub (Recommended)

1. Push your project to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — just click **Deploy**
5. Your site goes live at `your-project.vercel.app`

### Method 2 – Vercel CLI (from terminal)

```bash
# Step 1 – install the Vercel CLI (only once)
npm install -g vercel

# Step 2 – build your project
npm run build

# Step 3 – deploy!
vercel

# Answer the prompts:
#   Set up and deploy? → Y
#   Which scope?       → your account
#   Link to existing?  → N
#   Project name?      → shophub (or anything)
#   Directory?         → ./  (press Enter)
```

The CLI gives you a live URL instantly. ✅

> **Why vercel.json?**  
> React Router uses client-side routing. Without `vercel.json`, refreshing
> on `/wishlist` would give a 404. The rewrite rule fixes this.

---

## 📁 Project Structure

```
shopHub/
├── vercel.json              ← Vercel deployment config (fixes page refresh)
├── index.html               ← HTML entry point
├── vite.config.js
├── tailwind.config.js
├── package.json
└── src/
    ├── App.jsx              ← Root: routing, dark mode, cart drawer
    ├── main.jsx             ← Entry: Redux Provider + BrowserRouter
    ├── styles/index.css     ← Tailwind + animations
    │
    ├── data/
    │   └── products.js      ← ★ CHANGE IMAGES HERE ★ (also fallback data)
    │
    ├── hooks/
    │   ├── useFetchProducts.js      ← ★ FETCH API IS HERE ★
    │   ├── useFilteredProducts.js   ← search + filter + sort
    │   └── useToast.js              ← notification logic
    │
    ├── store/
    │   ├── store.js         ← Redux root store
    │   ├── cartSlice.js     ← cart: add, update, remove
    │   └── wishlistSlice.js ← wishlist: toggle by product ID
    │
    ├── components/
    │   ├── Navbar.jsx       ← sticky header + search bar
    │   ├── Footer.jsx
    │   ├── ProductCard.jsx  ← product card (supports real images)
    │   ├── ProductModal.jsx ← product detail popup
    │   ├── CartDrawer.jsx   ← slide-in cart panel
    │   ├── Stars.jsx        ← star rating display
    │   ├── Badge.jsx        ← "Best Seller", "Deal" labels
    │   └── Toast.jsx        ← bottom notification
    │
    └── pages/
        ├── HomePage.jsx     ← uses Fetch API + product grid
        ├── WishlistPage.jsx
        └── ProfilePage.jsx
```
