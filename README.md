# Intelli-Credit

AI-Powered Credit Decisioning Engine — A modern web application for generating Credit Appraisal Memorandums using artificial intelligence.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 📦 Tech Stack

- **React 18** + **TypeScript**
- **Vite 6** (build tool)
- **Tailwind CSS 4** (styling)
- **Framer Motion** (animations)
- **React Router 7** (client-side routing)
- **Radix UI** (accessible components)
- **Recharts** (data visualization)
- **Sonner** (toast notifications)

## 🎨 Themes

The app includes 7 built-in themes:
- Default (Blue), Emerald Green, Rose Red
- ✨ Neon Purple Glow, ✨ Neon Cyan Glow
- 🔥 Bronze Glow, 🌌 Cosmic Blue

Switch themes via the palette picker on the landing page or the Settings panel in the dashboard.

## 📁 Project Structure

```
├── index.html              # Entry HTML
├── package.json            # Dependencies & scripts
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── vercel.json             # Vercel SPA routing config
├── postcss.config.mjs      # PostCSS configuration
├── src/
│   ├── main.tsx            # App entry point
│   ├── vite-env.d.ts       # Vite type declarations
│   ├── styles/
│   │   ├── index.css       # Global styles
│   │   └── theme.css       # Theme definitions
│   └── app/
│       ├── App.tsx          # Root component
│       ├── routes.tsx       # Route definitions
│       ├── layouts/
│       │   └── dashboard-layout.tsx
│       ├── pages/
│       │   ├── login.tsx
│       │   ├── company-profile.tsx
│       │   ├── data-input.tsx
│       │   └── analysis-results.tsx
│       └── components/
│           ├── HeroSection.tsx
│           └── ui/           # Reusable UI components
```

## 🌐 Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Vercel auto-detects Vite — click **Deploy**
5. Done! Your app is live.

### Build Settings (auto-detected)
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

## 📝 License

Private project.
