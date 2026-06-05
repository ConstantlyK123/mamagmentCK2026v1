# 🪁 Constantly Kiting Manager

Booking and management system for Constantly Kiting, Langebaan, South Africa.

## Live URL
Once deployed: `https://<your-github-username>.github.io/constantly-kiting/`

---

## Project Structure

```
constantly-kiting/
├── index.html          ← Shell: loads all scripts in order
├── styles.css          ← All global styles & CSS variables
├── README.md           ← This file
└── js/
    ├── utils.js        ← Helper functions, usePersist hook
    ├── data.js         ← Default seed data & constants
    ├── components.js   ← Shared UI primitives (Inp, Sel, Mini, CalMonth…)
    ├── App.js          ← Root component: all state, mutations, routing
    └── tabs/
        ├── Dashboard.js
        ├── Clients.js
        ├── Booking.js
        ├── ManageBooking.js
        ├── Invoices.js
        ├── Planner.js
        ├── Payments.js
        ├── Reports.js
        └── Admin.js
```

---

## How to Deploy on GitHub Pages (step by step)

### 1 — Create a GitHub account
Go to https://github.com and sign up if you don't have an account.

### 2 — Create a new repository
1. Click the **＋** icon (top right) → **New repository**
2. Name it: `constantly-kiting`
3. Set it to **Public**
4. Do NOT tick "Add a README" (we have one already)
5. Click **Create repository**

### 3 — Upload your files
1. On the empty repo page, click **uploading an existing file**
2. Drag and drop the entire `constantly-kiting` folder contents:
   - `index.html`
   - `styles.css`
   - `README.md`
   - The entire `js/` folder (with `tabs/` inside)
3. Click **Commit changes**

### 4 — Enable GitHub Pages
1. Go to your repo → **Settings** tab
2. Scroll to **Pages** (left sidebar)
3. Under **Source** → select **Deploy from a branch**
4. Branch: `main` / Folder: `/ (root)`
5. Click **Save**

### 5 — Wait ~2 minutes, then visit your URL
`https://<your-github-username>.github.io/constantly-kiting/`

That's it. No build step, no command line, no server needed.

---

## Passwords

| Area    | Password   |
|---------|------------|
| Reports | `admin123` |
| Admin   | `admin123` |

Change these in `js/data.js` → `const PWD = "your-new-password";`

---

## Data Storage
All data is saved to **localStorage** in the browser. This means:
- Data persists across page refreshes ✓
- Data is saved per device/browser — not shared between devices ✗

For multi-device shared data (Stage 2), a backend like Supabase will be needed.

---

## Updating the App
To update any file after deployment:
1. Go to your GitHub repo
2. Click on the file you want to change
3. Click the **pencil (edit)** icon
4. Make your changes
5. Click **Commit changes**

The live site updates automatically within ~1 minute.
