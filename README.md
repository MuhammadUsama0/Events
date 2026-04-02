# 🎉 EventSpot — Featured Events Page
```
## 🛠️ Technologies & Tools

| Technology | Usage |
|---|---|
| **HTML5** | Semantic page structure |
| **CSS3** | Custom properties, animations, responsive layout |
| **Bootstrap 5.3** | Grid, navbar, modal, toast, utility classes |
| **Bootstrap Icons | All iconography |
| **Google Fonts** | Clash Display (headings) · DM Sans (body) |
| **Vanilla JavaScript (ES6+)** | Dynamic rendering, search, filter, modal logic |
| **Ticketmaster Discovery API v2** | Live event data (with dummy data fallback) |

---

## ▶️ How to Run

This is a **static website** — no build tools or servers required.

### Option — Live Server (recommended for development)
1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` → **Open with Live Server**.

### Option B — Deploy
- **GitHub Pages**: Push to a repo → Settings → Pages → Deploy from branch.
---

## 🌟 Features Implemented

### Core Requirements ✅
- [x] Sticky responsive **navigation bar** (logo + Home / Events / Contact)
- [x] Full-screen **hero section** with animated background shapes
- [x] **Featured Events** grid — 5 event cards
- [x] Each card: event name, date & time, location, description, Register button

### Bonus Features ✅
- [x] **Live search bar** — filters by event name, location, or description
- [x] **Category dropdown filter** — Music / Tech / Food / Art / Sports
- [x] **Ticketmaster API integration** — fetches real events with graceful fallback
- [x] **Dummy JSON fallback** — 5 Pakistan-based events shown if API is unavailable
- [x] **Register modal** — name, email, phone fields (UI demo, no backend)
- [x] **Toast notification** — confirmation after clicking Register
- [x] **Animated loading spinner** while events are being fetched
- [x] **Scroll-aware navbar** — adds shadow on scroll
- [x] **Image lazy loading** + error fallback
- [x] **Dark theme** with animated gradient hero

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| Mobile (< 576px) | 1-column card grid, stacked nav |
| Tablet (576–992px) | 2-column card grid |
| Desktop (≥ 992px) | 3-column card grid, inline nav |