# Project Requirements Document: Stroomp Livestreaming Platform

---

## 1. Project Overview

The **Stroomp Livestreaming Platform** is a web application that provides a complete solution for live streaming, real-time chat, crypto donations, and streamer analytics. It sets up the common building blocks for a modern livestreaming platform with secure user authentication and a comprehensive dashboard for streamers.

This platform is being built to solve the friction streamers and viewers face when using existing solutions: complex setup, limited monetization options, and poor community engagement tools. Key objectives include: 1) delivering a fully working livestreaming solution with low latency, 2) providing real-time chat functionality, 3) enabling crypto donations with multiple currency support, 4) offering comprehensive analytics for streamers, and 5) ensuring a responsive, accessible user interface. Success is measured by having a complete end-to-end streaming solution with all core features working seamlessly.

---

## 2. In-Scope vs. Out-of-Scope

### In-Scope (Version 1)
- User registration (sign-up) form with validation
- User login (sign-in) form with validation
- Next.js API routes handling:
  - Credential validation
  - Password hashing (e.g., bcrypt)
  - Session creation or JWT issuance
- Streamer dashboard with analytics:
  - Viewer count tracking
  - Donation history
  - Stream statistics
- Livestream player with real-time chat
- Crypto donation system with multiple currency support
- User profiles with customizable information
- Protected dashboard pages under `/dashboard`:
  - `layout.tsx` wrapping dashboard content
  - `page.tsx` rendering streamer analytics
- Global application layout in `/app/layout.tsx`
- Basic styling via `globals.css` and component-specific CSS
- TypeScript strict mode enabled
- Database integration with PostgreSQL via Drizzle ORM

### Out-of-Scope (Later Phases)
- Advanced streaming features (VOD, clips, highlights)
- Social features (following, communities, notifications)
- Advanced moderation tools (AI content filtering, advanced banning)
- Mobile applications (iOS/Android)
- Unit, integration, or end-to-end testing suites
- CI/CD pipeline and production deployment scripts

---

## 3. User Flow

A new visitor lands on the root URL and sees a welcome page with options to **Sign Up** or **Sign In**. If they choose Sign Up, they fill in their email, password, and hit "Create Account." The form submits to the authentication API, which hashes the password, creates a new user session or token, and redirects them to the dashboard. If any input is invalid, an inline error message explains the issue (e.g., "Password too short").

Once authenticated, users can choose to become streamers by updating their profile. Streamers can then set up their streaming software using a unique stream key provided in their dashboard. They start broadcasting, and their stream appears in the "Live Streams" section.

Viewers can browse live streams, join the chat, and send crypto donations to streamers. All interactions are real-time and update instantly.

Streamers have access to a comprehensive dashboard showing viewer counts, donation history, and stream statistics. They can also manage their profile, view past streams, and moderate their chat.

---

## 4. Core Features

- **Sign-Up Page (`/app/sign-up/page.tsx`)**: Form fields for email & password, client-side validation, POST to auth API.
- **Sign-In Page (`/app/sign-in/page.tsx`)**: Form fields for email & password, client-side validation, POST to auth API.
- **Authentication API (`/app/api/auth/route.ts`)**: Handles both registration and login based on HTTP method, integrates password hashing (bcrypt) and session or JWT logic.
- **Streamer Dashboard (`/app/dashboard/page.tsx`)**: Comprehensive analytics for streamers including viewer counts, donation history, and stream statistics.
- **Livestream Player (`/app/stream/[id]/page.tsx`)**: Video player with real-time chat integration.
- **Live Streams List (`/app/streams/page.tsx`)**: Browse all currently live streams.
- **User Profiles (`/app/profile/[id]/page.tsx`)**: Customizable user profiles with social links and stream history.
- **Crypto Donations (`/app/api/donation/route.ts`)**: API for processing crypto donations with multiple currency support.
- **Real-time Chat (`/app/api/chat/route.ts`)**: API for sending and receiving chat messages in real-time.
- **Global Layout (`/app/layout.tsx` + `globals.css`)**: Shared header, footer, and CSS resets across all pages.
- **Database Integration**: PostgreSQL via Drizzle ORM for all data storage.
- **TypeScript Configuration**: `tsconfig.json` with strict mode and path aliases.

---

## 5. Tech Stack & Tools

- **Framework**: Next.js (App Router) for file-based routing, SSR/SSG, and API routes.
- **Language**: TypeScript for type safety.
- **UI Library**: React 18 for component-based UI.
- **Styling**: Tailwind CSS for utility-first styling approach.
- **Backend**: Node.js runtime provided by Next.js API routes.
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations.
- **Password Hashing**: bcrypt (npm package).
- **Session/JWT**: Better Auth for modern authentication flows.
- **Real-time Communication**: WebSocket integration for chat.
- **Crypto Integration**: Web3 libraries for crypto donation processing.
- **IDE & Dev Tools**: VS Code with ESLint, Prettier extensions.

---

## 6. Non-Functional Requirements

- **Performance**: Initial page load under 200 ms on a standard broadband connection. API responses under 300 ms.
- **Security**:
  - HTTPS only in production.
  - Proper CORS, CSRF protection for API routes.
  - Secure password storage (bcrypt with salt).
  - No credentials or secrets checked into version control.
  - Input validation and sanitization for all user data.
- **Scalability**: Structure must support adding more features without rewiring core app.
- **Usability**: Forms should give real-time feedback on invalid input. Layout must be responsive (mobile > 320 px).
- **Maintainability**: Code must adhere to TypeScript strict mode. Linting & formatting enforced by ESLint/Prettier.
- **Accessibility**: All components must meet WCAG 2.1 AA standards.

---

## 7. Constraints & Assumptions

- **Database**: Uses PostgreSQL with Drizzle ORM for all data storage.
- **Node Version**: Requires Node.js >= 18.
- **Next.js Version**: Built on Next.js 15+ App Router with Turbopack.
- **Authentication**: Uses Better Auth for authentication flows.
- **Hosting**: Targets serverless or Node.js-capable hosting (e.g., Vercel, Netlify).
- **Browser Support**: Modern evergreen browsers; no IE11 support required.
- **Streaming Infrastructure**: Assumes availability of RTMP/WebRTC/HLS streaming server (external to this application).

---

## 8. Known Issues & Potential Pitfalls

- **Streaming Infrastructure**: This application provides the frontend and backend for streaming but requires a separate streaming server (e.g., nginx-rtmp, Wowza, or custom WebRTC solution).
  *Mitigation*: Clearly document integration requirements and provide example configurations.

- **Crypto Integration Complexity**: Supporting multiple cryptocurrencies can be complex.
  *Mitigation*: Start with one or two major cryptocurrencies and expand based on demand.

- **Real-time Scaling**: Chat and viewer count updates need to scale well.
  *Mitigation*: Use efficient WebSocket implementations and consider message queuing systems for high-load scenarios.

- **Database Performance**: As the user base grows, database queries may slow down.
  *Mitigation*: Implement proper indexing, caching strategies, and consider database read replicas.

- **Error Handling Gaps**: Client and server must handle edge cases (network failures, malformed input).
  *Mitigation*: Define a standard error response schema and show user-friendly messages.

---

This PRD should serve as the single source of truth for the AI model or any developer working on the Stroomp Livestreaming Platform. It contains all functional and non-functional requirements with no ambiguity, enabling seamless development.