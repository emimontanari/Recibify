# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a receipt and signature management web application built with Next.js 15, featuring real-time WebSocket communication and WhatsApp integration. The application allows users to create, manage, and digitally sign receipts (recibos), with subscription-based tiers for personal and business users.

## Development Commands

### Start Development Server
```bash
npm run dev
```
Runs a custom server (server.ts) with nodemon for auto-restart. Logs output to `dev.log`. The server integrates Next.js with Socket.IO on port 3000.

### Build & Production
```bash
npm run build          # Build the Next.js application
npm start             # Start production server (logs to server.log)
```

### Database Commands
```bash
npm run db:push       # Push schema changes to database without migrations
npm run db:generate   # Generate Prisma Client
npm run db:migrate    # Create and run migrations
npm run db:reset      # Reset database and re-run migrations
```

### Code Quality
```bash
npm run lint          # Run ESLint (note: errors ignored during builds)
```

## Architecture

### Custom Server Architecture
This project uses a **custom Next.js server** (server.ts) instead of the standard Next.js server. This is critical to understand:

- **server.ts** creates an HTTP server that handles both Next.js requests and Socket.IO WebSocket connections
- Socket.IO runs on the same port (3000) at path `/api/socketio`
- The custom server is necessary for real-time features and must be used for both dev and production
- DO NOT use `next dev` or `next start` directly - always use the npm scripts

### Database Schema (Prisma with SQLite)

The application uses SQLite as the database with the following core models:

**User Model**
- Supports both PERSONAL and BUSINESS user types
- Subscription plans: FREE, PROFESSIONAL, BUSINESS
- Tracks subscription expiration dates
- Relations: receipts (Recibo[]), signatures (Signature[])

**Recibo (Receipt) Model**
- Unique receipt numbers for each document
- Status tracking: PENDING, PAID, CANCELLED, EXPIRED
- Supports multi-currency transactions
- WhatsApp sending status tracking
- Due date functionality for payment tracking
- Relations: issuer (User), signatures (Signature[])

**Signature Model**
- Digital signature capture and storage
- Can be from registered users or external signers
- Tracks IP address and user agent for audit trail
- Status: PENDING, SIGNED, REJECTED
- Stores signature data as base64 or similar format
- Relations: receipt (Recibo), signer (User, optional)

**Category Model**
- Predefined or custom receipt categories
- Color coding for UI organization

### Authentication (NextAuth.js)
Located in `src/lib/auth.ts`:
- Uses Prisma Adapter for database sessions
- Supports Google OAuth and Email providers
- JWT-based session strategy
- Custom sign-in pages at `/auth/signin` and `/auth/signup`
- Session includes user.id from JWT token

Environment variables required:
- GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
- EMAIL_SERVER_HOST, EMAIL_SERVER_PORT, EMAIL_SERVER_USER, EMAIL_SERVER_PASSWORD
- EMAIL_FROM
- DATABASE_URL

### WebSocket Integration
Located in `src/lib/socket.ts` and integrated in `server.ts`:
- Socket.IO server listens on `/api/socketio` path
- Current implementation is echo server (sends messages back to sender)
- Connection handling with welcome messages
- Ready for real-time receipt updates, signature notifications, etc.

### WhatsApp Integration
Located in `src/lib/whatsapp.ts`:
- Phone number formatting with Argentina country code (+54) as default
- WhatsApp Web link generation for direct messaging
- API endpoint at `/api/whatsapp/send` for sending receipts
- Tracks whatsappSent status on Receipt model

### UI Framework (shadcn/ui)
Configuration in `components.json`:
- Style: "new-york"
- Base color: neutral
- CSS variables enabled
- All UI components in `src/components/ui/`
- Path aliases: @/components, @/lib, @/hooks, @/components/ui

### Project Structure
```
src/
├── app/
│   ├── api/              # API routes (auth, health, seed, subscriptions, whatsapp)
│   ├── auth/             # Auth pages (signin, signup)
│   ├── dashboard/        # Dashboard page
│   ├── plans/            # Subscription plans page
│   ├── receipts/         # Receipt management pages (list, new)
│   ├── sign/[id]/        # Public signature page
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Landing page
│   └── globals.css       # Global styles with Tailwind
├── components/
│   └── ui/              # shadcn/ui components
├── hooks/               # Custom React hooks
└── lib/
    ├── auth.ts          # NextAuth configuration
    ├── db.ts            # Prisma client instance
    ├── socket.ts        # Socket.IO setup
    ├── whatsapp.ts      # WhatsApp utilities
    ├── seed.ts          # Database seeding
    └── utils.ts         # General utilities
```

## Important Configuration Notes

### TypeScript Configuration
- Path alias `@/*` maps to `src/*`
- `noImplicitAny` is set to false
- Build errors are NOT blocking (ignoreBuildErrors: true)

### Next.js Configuration
- TypeScript and ESLint errors ignored during builds
- React strict mode disabled
- Webpack hot module replacement disabled in dev (nodemon handles restarts)
- This is intentional for the custom server architecture

### Socket.IO Setup
When working with real-time features:
1. Server-side: Update `src/lib/socket.ts` to handle new event types
2. Client-side: Use socket.io-client to connect to `/api/socketio`
3. Connection URL: `ws://localhost:3000/api/socketio`

## Development Workflow

### Adding New Receipt Features
1. Update Prisma schema if database changes needed
2. Run `npm run db:push` or `npm run db:migrate`
3. Run `npm run db:generate` to update Prisma Client
4. Create/update API routes in `src/app/api/`
5. Update UI pages in `src/app/receipts/`

### Adding New UI Components
Use shadcn/ui CLI (if available) or manually add to `src/components/ui/`:
```bash
npx shadcn@latest add [component-name]
```

### Database Seeding
Seed data can be added via `/api/seed` endpoint or by updating `src/lib/seed.ts`.

## Tech Stack Summary
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Database**: SQLite with Prisma ORM
- **Auth**: NextAuth.js with Google & Email providers
- **Real-time**: Socket.IO integrated with custom server
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod validation
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **i18n**: Next Intl (configured but implementation varies by page)

## Business Logic Notes

- Receipts can be sent via WhatsApp after creation
- Digital signatures can be collected from external users via public link (`/sign/[id]`)
- Subscription tiers likely gate features (check business requirements)
- Receipt numbers must be unique across the system
- Signature tracking includes audit information (IP, user agent, timestamp)
