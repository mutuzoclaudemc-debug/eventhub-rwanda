# EventHub Rwanda 🇷🇼

> Rwanda's premier event discovery, ticketing, and management platform.
> Built by [Ireme Cloud Ltd.](https://iremecloud.com)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20-green)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)](https://postgresql.org)

---

## ✨ What is EventHub Rwanda?

EventHub Rwanda is a full-stack event ticketing and management platform built specifically for the Rwandan market. It covers the complete lifecycle of an event — from discovery and ticket purchase to organiser analytics and real-time check-in.

### Three Portals
| Portal | Users | Access |
|--------|-------|--------|
| 🎟️ **Attendee** | General public | Browse events, buy tickets, download QR tickets |
| 🎪 **Organiser** | Event companies | Create events, manage attendees, track revenue, negotiate fees |
| 🛡️ **Admin** | EventHub staff | Platform management, organiser approvals, fee income, audit logs |

---

## 🚀 Features

### For Attendees
- Browse and search events by category, date, price
- Buy tickets with **MTN MoMo**, **Airtel Money**, **Visa/Mastercard**, bank transfer, or cash
- Receive a beautiful QR-coded digital ticket by email
- View seat section, row, gate information

### For Organisers
- Self-registration with own credentials
- Create events with multiple ticket tiers (General, VIP, Group)
- Real-time dashboard: tickets sold, revenue, attendees
- QR code check-in for attendees
- Venue enquiry marketplace
- **Fee negotiation system** — propose any custom platform fee rate

### For Admins
- Full platform overview — gross revenue, EventHub fee income, payouts
- Approve, suspend or manage all organisers
- Review and respond to fee negotiation requests with counter-offers
- Audit log of all platform actions
- Fee rate and payout configuration

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js 20 + Express 4
- **Database:** PostgreSQL 15 via Prisma ORM
- **Auth:** JWT (access + refresh tokens with rotation)
- **Email:** Resend
- **Payments:** Flutterwave + MTN MoMo API + Airtel Money API

### Frontend
- **Framework:** React 18 + Vite 5
- **Styling:** Custom design system (no CSS framework)
- **State:** React Context + custom hooks
- **Fonts:** Syne + DM Sans (Google Fonts)

---

## 📁 Project Structure

```
eventhub-rwanda/
├── backend/                 ← Node.js REST API
│   ├── prisma/
│   │   ├── schema.prisma    ← Database schema (13 tables)
│   │   └── seed.js          ← Sample data
│   └── src/
│       ├── routes/          ← 35 API endpoints
│       ├── services/        ← Business logic
│       ├── middleware/       ← Auth, error handling
│       └── utils/           ← Logger, slugify
│
├── frontend/                ← React app (Vite)
│   └── src/
│       ├── App.jsx          ← Main application (single-file architecture)
│       ├── api/             ← API client + all endpoint modules
│       ├── context/         ← Auth context
│       └── hooks/           ← Data fetching hooks
│
├── ARCHITECTURE.md          ← System design document
├── FILE_STRUCTURE.md        ← Complete file reference
└── INTEGRATION_GUIDE.md     ← How to connect frontend to backend
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL 15
- Git

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/eventhub-rwanda.git
cd eventhub-rwanda
```

### 2. Set up the backend
```bash
cd backend
npm install

# Copy and fill environment variables
cp .env.example .env
# Edit .env with your database URL, JWT secrets, API keys

# Set up database
npm run db:generate
npm run db:push
npm run db:seed

# Start the API
npm run dev
```

### 3. Set up the frontend
```bash
cd frontend
npm install

# Set API URL
echo "VITE_API_URL=http://localhost:4000/api" > .env.local

# Start the dev server
npm run dev
```

### 4. Open the app
- Frontend: `http://localhost:5173`
- API: `http://localhost:4000`
- Health check: `http://localhost:4000/health`

### Demo Accounts (after seeding)
| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@eventhub.rw` | `admin2026` |
| Organiser | `organiser@ireme.rw` | `ireme2026` |

---

## 🔑 Environment Variables

### Backend (`backend/.env`)
```env
DATABASE_URL=postgresql://user:password@localhost:5432/eventhub_rwanda
JWT_ACCESS_SECRET=your_64_char_secret
JWT_REFRESH_SECRET=your_other_64_char_secret
FLW_SECRET_KEY=FLWSECK_TEST-...
MTN_MOMO_SUBSCRIPTION_KEY=...
AIRTEL_CLIENT_ID=...
RESEND_API_KEY=re_...
```

See `backend/.env.example` for the full list.

### Frontend (`frontend/.env.local`)
```env
VITE_API_URL=http://localhost:4000/api
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| GET | `/api/events` | List public events |
| POST | `/api/tickets/initiate` | Start ticket purchase |
| POST | `/api/payments/momo` | MTN MoMo push payment |
| POST | `/api/payments/flutterwave` | Card payment |
| POST | `/api/tickets/:ref/checkin` | Check in attendee |
| GET | `/api/dashboard/stats` | Organiser stats |
| GET | `/api/admin/stats` | Platform stats |
| PUT | `/api/negotiations/admin/:id` | Admin fee decision |

Full list in [FILE_STRUCTURE.md](FILE_STRUCTURE.md)

---

## 💳 Payment Methods

| Method | Provider | Type |
|--------|----------|------|
| MTN Mobile Money | MTN MoMo API | Push notification |
| Airtel Money | Airtel Africa API | Push notification |
| Visa / Mastercard | Flutterwave | Card redirect |
| Bank Transfer | Manual | Instructions shown |
| Cash | N/A | Reserve, pay at gate |

---

## 🚢 Deployment

### Backend — Railway
1. Create a new project on [railway.app](https://railway.app)
2. Connect your GitHub repo
3. Add a PostgreSQL database plugin
4. Set all environment variables
5. Deploy — Railway auto-detects Node.js

### Frontend — GitHub Pages
The frontend is configured to deploy automatically via GitHub Actions on every push to `main`.

Live URL: `https://YOUR_USERNAME.github.io/eventhub-rwanda/`

---

## 🗺️ Roadmap

- [x] Multi-role auth (Attendee, Organiser, Admin)
- [x] Event creation and management
- [x] QR-coded ticket generation
- [x] MTN MoMo + Airtel + Card payments
- [x] Fee negotiation system
- [x] Organiser analytics dashboard
- [x] Venue marketplace
- [ ] Mobile app (React Native)
- [ ] Real-time notifications (WebSockets)
- [ ] Ticket resale marketplace
- [ ] Multi-city support (Musanze, Butare, Rubavu)
- [ ] USSD ticket access (`*XXX#`)

---

## 🤝 Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

[MIT](LICENSE) © 2026 Ireme Cloud Ltd.

---

## 👥 Built By

**Ireme Cloud Ltd.** — Kigali, Rwanda 🇷🇼

> *Powering unforgettable experiences across Rwanda.*
