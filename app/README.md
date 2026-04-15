# EventHub Rwanda 🎟️🇷🇼

**By Ireme Cloud Ltd.** — The all-in-one event & venue management platform for Rwanda.

This repo contains two things:
1. **`/app`** — The full React web application (Vite + React 18)
2. **`/index.html`** (root) — The static pitch deck (no build needed)

---

## 🚀 Run the App Locally

```bash
cd app
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173)

---

## 🌐 Deploy to GitHub Pages (Automatic)

The repo includes a GitHub Actions workflow that **auto-deploys on every push to `main`**.

### One-time setup:
1. Go to your repo → **Settings → Pages**
2. Under *Source*, select **GitHub Actions**
3. Push to `main` — the workflow handles the rest

Your app will be live at:
```
https://<your-username>.github.io/<repo-name>/
```

### Manual deploy (no Actions):
```bash
cd app
npm install
npm run build
# Then upload the contents of app/dist/ to any static host
```

---

## 📁 Project Structure

```
/
├── index.html                        ← Pitch deck (standalone, no build)
├── README.md
└── app/
    ├── index.html                    ← Vite entry
    ├── package.json
    ├── vite.config.js
    ├── .github/
    │   └── workflows/
    │       └── deploy.yml            ← Auto-deploy to GitHub Pages
    └── src/
        ├── main.jsx                  ← React entry point
        └── App.jsx                   ← Full EventHub Rwanda app
```

---

## ✨ App Features

| Page | Description |
|------|-------------|
| **Landing** | Hero, features, how it works, pricing, CTA |
| **Events** | Browse & filter 6 upcoming Rwanda events |
| **Venues** | Marketplace with 6 Kigali venues + enquiry form |
| **Dashboard** | Organizer panel: overview, create event, attendees, revenue |
| **Tickets** | 3-step checkout: select → pay (MoMo/Airtel/Card) → confirm |

---

## 🛠️ Tech Stack

- **React 18** with hooks
- **Vite 5** for build tooling
- **Google Fonts** (Playfair Display + DM Sans)
- Zero external UI libraries — all custom CSS-in-JS

---

## 📬 Contact

**Ireme Cloud Ltd.**  
contact@iremecloud.com  
www.iremecloud.com  
Kigali, Rwanda · Founded 2024
