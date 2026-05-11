# Alghadir Transit 🚛

[![Next.js](https://img.shields.io/badge/Next.js-14+-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)](https://typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

A modern corporate website for **Alghadir Transit** — a cargo and transportation company. Built with Next.js App Router, featuring dynamic content management, multi-language support, and an admin panel.

## Features

- **Dynamic Content** — Manageable content sections (About, Services, Fleet, FAQ)
- **Admin Panel** — Secure dashboard for content & contact management
- **Contact System** — Email notification for inquiries
- **Responsive Design** — Fully mobile-optimized interface
- **SEO Optimized** — Meta tags, sitemap, and structured data

## Quick Start

```bash
npm install
npm run dev      # Development
npm run build    # Production build
npm start        # Production server
```

## Project Structure

```
├── app/              # Next.js App Router (pages & API)
├── components/       # Reusable UI components
├── lib/              # Services, utilities, validations
├── data/             # Static content data
├── hooks/            # Custom React hooks
├── types/            # TypeScript type definitions
└── public/           # Static assets & images
```

## Environment Variables

```
CONTACT_EMAIL=your@email.com
SMTP_HOST=...
SMTP_PORT=...
SMTP_USER=...
SMTP_PASS=...
```

## License

MIT License — see [LICENSE](LICENSE)
