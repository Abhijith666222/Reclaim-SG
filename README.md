# ReClaim SG

**NEA Event Waste Matching Platform** — A National Environment Agency initiative connecting event organisers with charities, recyclers, and volunteers for sustainable event waste management in Singapore.

![ReClaim SG](https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80)

## Overview

ReClaim SG helps event organisers divert surplus food, goodies, materials, and packaging from incineration by matching them with:

- **Charities & food banks** — claim surplus food and goods for beneficiaries  
- **Recycling vendors** — contract for pre-sorted, single-resin packaging  
- **Upcycling partners** — receive banners, signage, and materials  
- **Volunteers** — sign up for collection and sorting roles  

The platform supports the [Zero Waste Masterplan](https://www.mse.gov.sg/policies/sustainability/zero-waste-masterplan) and [Resource Sustainability Act](https://www.nea.gov.sg/our-services/waste-management/mandatory-packaging-reporting) mandatory reporting framework.

## Features

- **Home** — Hero, persona selector (Organiser / Charity / Recycling / Volunteer), upcoming event cards with stream status  
- **Events** — Browse events and open event detail dashboards  
- **Event detail** — Per-event streams (Food, Goodies, Materials, Packaging, Personnel) with role-specific actions, modals, and toasts  
- **Impact Dashboard** — Platform-wide metrics: waste diverted, diversion rate, CO₂ avoided, cost savings; Environmental / Economic / Social pillars; monthly trends chart (Recharts); stream performance; top events table  
- **Reports** — List of post-event reports with filters; individual report view (light theme, print-ready) with executive summary, donut chart, compliance, recommendations  
- **Resources** — Library of guidelines and tools with links to SFA, NEA, MSE, and Singapore Statutes (food donation, Good Samaritan Act, RSA, waste disposal fees, licensed collectors, 3R resources)  

## Tech stack

- **React 18** + **Vite**  
- **React Router 6**  
- **Tailwind CSS**  
- **Lucide React** (icons)  
- **Recharts** (Impact Dashboard charts)  

## Getting started

### Prerequisites

- Node.js 18+  
- npm or yarn  

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/     # AppLayout, BackgroundGradientAnimation, StarfieldBackground, TextParticle
├── context/        # PersonaContext (role selector state)
├── data/           # landingEvents, eventDetailData, impactDashboardData, reportsData, resourcesData
├── pages/          # LandingPage, EventDetailPage, ImpactDashboardPage, ReportsListPage, ReportDetailPage, ResourcesPage
├── App.jsx
├── main.jsx
└── index.css
```

## Data and compliance

All dashboard and report data in this repo is **demo/mock data** for the front-end. Resource links point to official Singapore government sites (SFA, NEA, MSE, AGC SSO) where applicable.

---

*ReClaim SG — A National Environment Agency Initiative · Zero Waste Masterplan*
