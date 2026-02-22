# AIQ Digital Studio — Website

Modern, photocentric photography studio website with a client-facing interface and admin control panel.

## 🚀 Quick Start

1. Open `index.html` in your browser — that's it! No build step needed.
2. Admin panel: Navigate to `admin/index.html` and sign in.
   - **Username:** `admin`
   - **Password:** `Admin!@2026`

## 🎨 Features

- **3 Themes** — Dark (neon accents), Light (clean minimal), Colorful (vibrant multi-color)
- **Animated Hero** — Gradient background with bold typography
- **Portfolio Grid** — Filterable by category with parallax tilt on hover
- **Photo Galleries** — 5 tabs: Candid, Portrait, Architectural, Landscape, Abstract
- **Services** — 4 cards with hover animations
- **Case Studies** — Storytelling format (Problem → Process → Solution)
- **Testimonials** — Auto-rotating carousel with stars
- **Custom Cursor** — Morphing cursor on interactive elements
- **Scroll Animations** — IntersectionObserver-based reveal effects
- **Lightbox Viewer** — Click any photo for full-screen view with keyboard nav
- **Contact Form** — With floating labels
- **Admin Panel** — Full CRUD for all content, export/import as JSON

## 📁 Structure

```
├── index.html              # Client website
├── admin/index.html        # Admin panel
├── assets/
│   ├── css/
│   │   ├── main.css        # Design system & themes
│   │   ├── animations.css  # Keyframes & utilities
│   │   └── admin.css       # Admin panel styles
│   └── js/
│       ├── app.js          # Main app logic & data store
│       ├── animations.js   # Scroll & hover animations
│       ├── cursor.js       # Custom cursor effects
│       ├── theme.js        # Theme switcher
│       └── admin.js        # Admin auth & CRUD
```

## 📦 GitHub Pages Hosting

- **Max free storage:** 1 GB (repo + site)
- **Bandwidth:** 100 GB/month
- **Photo budget:** ~800 MB (use WebP, ~50–150 KB each)
- **Videos:** Embed from YouTube/Vimeo — don't store in repo
- Deploy via Settings → Pages → Deploy from branch (main)

## 🔧 Customization

All content is managed via the Admin Panel or by editing localStorage data. Use "Export/Import" in the admin to backup and restore.
