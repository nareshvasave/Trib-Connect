# 🏹 Adivasi Connect ("Connecting Every Tribal Community")

> **India's largest digital ecosystem dedicated to preserving tribal culture while connecting indigenous communities through modern technology.**

![Adivasi Connect Banner](https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80)

---

## 🌟 Overview & Mission

**Adivasi Connect** is a complete, production-grade social media & community platform designed specifically for the 104+ million tribal citizens of India (including Gond, Santhal, Bhil, Munda, Khasi, Garo, Toda, Baiga, Oraon, and PVTGs).

It blends modern social media capabilities (comparable to Facebook, Instagram, and LinkedIn) with specialized tribal welfare tools:
- **Liquid Glass Aesthetic**: Modern Apple Liquid Glass theme with glassmorphism cards, glowing ambient effects, dark/light mode toggle, floating navigation, and micro-animations.
- **Social Feed & Stories**: Multi-reaction engine (Like, Love, Care, Laugh, Wow, Sad, Angry), 24h stories slider, community polls, nested comments, location tags, tribe badges.
- **Short Video Reels**: TikTok / Instagram style vertical video swiper with audio tracks, creator profiles, and downloads.
- **Realtime Messenger & Calls**: Encrypted chat interface, voice notes, media sharing, and LiveKit video call modal integration.
- **Tribe Communities**: Dedicated clan hubs for major Indian tribes (Gond, Santhal, Bhil, Munda, Khasi, Toda, etc.).
- **Artisan Marketplace**: Authentic tribal handicrafts (Dokra metalcraft, Warli canvas art, Toda embroidery, wild forest honey) with Razorpay/Stripe mock checkout.
- **Government Schemes**: Searchable directory for PM-JANMAN, Van Dhan Vikas Yojana, Eklavya Model Schools, Forest Rights Act guidance, and eligibility calculator.
- **Agriculture & MFP Mandi MSP**: Live Minimum Support Prices (MSP) set by Govt of India, district mandi rates, forest weather, and fire alerts.
- **Health & Emergency SOS**: Primary Health Center (PHC) locator with 1-click GPS Emergency SOS alert trigger.
- **Culture & Language Arcade**: Interactive lessons for Ol Chiki (Santali), Gondi, and Mundari, plus folk flute & drum audio archives.
- **Adivasi AI Companion**: AI Assistant for answering tribal law (FRA 2006, PESA Act) queries, scheme matching, and translation.
- **Admin & Moderator Panel**: Verification badge approval queue, system metrics, content moderation, and global broadcast announcements.

---

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI & Styling**: React 19, TypeScript, Tailwind CSS v3, Framer Motion, Lucide Icons
- **Theme**: Custom Apple Liquid Glass Design System (Light & Dark Mode)
- **Database Layer**: PostgreSQL & Prisma ORM Schema (`prisma/schema.prisma`)
- **API & Docs**: Next.js REST API routes (`/api/*`), OpenAPI 3.0 (`docs/openapi.json`), Postman Collection (`docs/postman_collection.json`)
- **DevOps**: Docker, Docker Compose, GitHub Actions CI/CD pipeline

---

## 📂 Project Structure

```
MyTribe/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (Home Feed)
│   ├── globals.css (Liquid Glass utilities)
│   ├── reels/page.tsx
│   ├── stories/page.tsx
│   ├── messenger/page.tsx
│   ├── communities/page.tsx
│   ├── marketplace/page.tsx & /cart/page.tsx
│   ├── schemes/page.tsx
│   ├── agriculture/page.tsx
│   ├── health/page.tsx
│   ├── culture/page.tsx
│   ├── jobs/page.tsx
│   ├── ai-assistant/page.tsx
│   ├── profile/[username]/page.tsx
│   ├── admin/page.tsx
│   └── api/ (posts, reels, marketplace, schemes)
├── components/
│   ├── layout/ (Navbar, Sidebar, RightBar, MobileDock)
│   ├── theme/ (ThemeProvider, ThemeToggle)
│   ├── ui/ (GlassCard, Avatar, VerifiedBadge, TribeBadge)
│   └── feed/ (StoryTray, PostItem, CreatePostModal)
├── lib/
│   ├── types.ts
│   └── mock-data.ts
├── prisma/
│   └── schema.prisma
├── docs/
│   ├── openapi.json
│   └── postman_collection.json
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

---

## 🛠️ Quick Start & Setup

### Prerequisites
- Node.js >= 20.x
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Prisma Generation
```bash
npx prisma generate
```

### 3. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🐳 Docker Deployment

To spin up both Next.js app and PostgreSQL container via Docker Compose:

```bash
docker-compose up --build -d
```

---

## 📜 License

Built with ❤️ for the Tribal Communities of India. Distributed under the MIT License.
