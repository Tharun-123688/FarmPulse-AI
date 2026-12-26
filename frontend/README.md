# FarmPulse AI — Frontend (Step 2)

This folder contains the **React + Vite + Tailwind CSS** landing page for **FarmPulse AI** (`Grow Smarter. Farm Better.`).

## Tech Stack

- **React** & **JavaScript (JSX)**
- **Vite** for fast local development and production bundling
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** for crisp vector icons
- **Framer Motion** for subtle section and accordion animations
- **React Router (`react-router-dom`)** for clearly marked placeholder routes (`/login`, `/register`, `/features/:slug`)

## Folder Structure

```text
frontend/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── assets/                 # Local bundled images (hero-agriculture.jpg)
    ├── components/
    │   ├── layout/             # Navbar and Footer
    │   ├── sections/           # Hero, Trust, Features, How It Works, Audiences, About, FAQ
    │   └── ui/                 # Reusable Button, Badge, SectionHeader, Logo, FeatureIcon
    ├── context/                # LanguageContext (EN, ES, HI, FR UI switcher)
    ├── data/                   # Centralized landing page copy and module definitions
    ├── pages/                  # HomePage, PlaceholderAuthPage, FeaturePlaceholderPage
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Setup & Scripts

1. Open a terminal inside `frontend/`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
   Vite will serve the app locally (by default at `http://localhost:5173`).
4. Build for production:
   ```bash
   npm run build
   ```
5. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Step 2 Scope Notes

- This release focuses strictly on the frontend landing experience and navigation structure.
- Login, registration, and module detail links navigate to clearly labeled **placeholder routes**—no backend APIs, fake AI responses, or fabricated analytics are included.

