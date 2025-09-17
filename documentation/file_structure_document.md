# File Structure Document: Stroomp Livestreaming Platform

---

## 1. Purpose

This document outlines the file and folder structure of the **Stroomp Livestreaming Platform** project. It explains where different types of files are located, how they relate to each other, and the reasoning behind this organization to help developers navigate and extend the codebase efficiently.

---

## 2. Root Directory Structure

```
stroomp-stream/
├── app/                    # Next.js app router pages and layouts
├── components/             # Reusable React components
├── db/                     # Database configuration and schema
├── documentation/          # Project documentation files
├── docker/                 # Docker configuration files
├── lib/                    # Utility functions and shared logic
├── public/                 # Static assets (images, fonts, etc.)
├── .dockerignore           # Files to ignore in Docker builds
├── .env.example            # Example environment variables
├── .gitignore              # Files to ignore in Git
├── .prettierrc             # Prettier configuration
├── components.json         # shadcn/ui configuration
├── docker-compose.yaml     # Docker Compose configuration
├── Dockerfile              # Docker build instructions
├── drizzle.config.ts       # Drizzle ORM configuration
├── eslint.config.mjs       # ESLint configuration
├── next.config.ts          # Next.js configuration
├── package.json            # Project dependencies and scripts
├── postcss.config.mjs      # PostCSS configuration
├── README.md               # Project overview and setup instructions
├── tsconfig.json           # TypeScript configuration
```

---

## 3. App Directory Structure

The `app/` directory follows Next.js App Router conventions:

```
app/
├── api/                    # API routes
│   ├── auth/              # Authentication endpoints
│   ├── stream/            # Stream management endpoints
│   ├── chat/              # Chat functionality endpoints
│   ├── donation/          # Donation processing endpoints
│   ├── profile/           # User profile endpoints
│   └── dashboard/         # Dashboard data endpoints
├── dashboard/             # Dashboard pages
│   ├── streamer/          # Streamer-specific dashboard
│   ├── viewer/            # Viewer-specific dashboard
│   ├── layout.tsx         # Dashboard layout
│   └── page.tsx           # Dashboard main page
├── streams/               # Live streams listing
│   └── page.tsx           # Streams listing page
├── stream/                 # Individual stream pages
│   ├── [id]/              # Dynamic route for stream ID
│   │   └── page.tsx       # Stream view page
├── sign-in/               # Sign-in page
│   └── page.tsx           # Sign-in form
├── sign-up/               # Sign-up page
│   └── page.tsx           # Sign-up form
├── layout.tsx             # Root layout with providers
├── page.tsx               # Landing page
└── globals.css            # Global styles
```

---

## 4. Components Directory Structure

The `components/` directory contains reusable UI components:

```
components/
├── ui/                    # shadcn/ui components
├── livestream-player.tsx  # Livestream player component
├── streamer-dashboard.tsx # Streamer dashboard component
├── user-profile.tsx       # User profile component
├── theme-toggle.tsx       # Theme toggle component
├── nav-main.tsx           # Main navigation component
├── nav-user.tsx           # User navigation component
└── nav-secondary.tsx      # Secondary navigation component
```

---

## 5. Database Directory Structure

The `db/` directory contains database configuration and schema definitions:

```
db/
├── schema/                # Database schema definitions
│   ├── auth.ts            # Authentication schema
│   ├── stream.ts          # Stream schema
│   ├── chat.ts            # Chat schema
│   ├── donation.ts        # Donation schema
│   ├── profile.ts         # User profile schema
│   ├── stats.ts           # Statistics schema
│   └── index.ts           # Schema exports
├── index.ts               # Database connection and configuration
└── seed.ts                # Database seeding script
```

---

## 6. Library Directory Structure

The `lib/` directory contains utility functions and shared logic:

```
lib/
├── auth.ts                # Authentication configuration
├── auth-client.ts         # Client-side authentication
├── db/                    # Database utilities
│   └── index.ts           # Database utility exports
└── utils.ts               # General utility functions
```

---

## 7. Documentation Directory Structure

The `documentation/` directory contains all project documentation:

```
documentation/
├── app_flow_document.md   # User flow documentation
├── app_flowchart.md       # Visual flowchart
├── backend_structure_document.md # Backend architecture
├── file_structure_document.md # File structure (this document)
├── frontend_guidelines_document.md # Frontend guidelines
├── ide_rules_document.md  # IDE setup and rules
├── project_requirements_document.md # Project requirements
├── security_guideline_document.md # Security guidelines
└── tech_stack_document.md # Technology stack overview
```

---

## 8. Docker Directory Structure

The `docker/` directory contains Docker configuration files:

```
docker/
├── postgres/              # PostgreSQL configuration
│   └── init.sql           # Database initialization script
└── app/                   # Application Docker configuration
```

---

## 9. Design Principles Behind the Structure

### 1. Separation of Concerns
- Frontend code is separated from backend/database code
- Reusable components are in their own directory
- API routes are grouped by functionality

### 2. Scalability
- The structure allows for easy addition of new features
- Database schema is modular and extensible
- Component library can grow without affecting core functionality

### 3. Maintainability
- Related files are grouped together
- Clear naming conventions make it easy to find files
- Documentation is centralized for easy access

### 4. Convention Over Configuration
- Follows Next.js App Router conventions
- Uses standard directory structures for components and utilities
- Leverages established patterns from the React/Next.js ecosystem

---

## 10. Naming Conventions

- **Directories**: Use lowercase with hyphens for separation (e.g., `user-profile`)
- **Files**: Use lowercase with hyphens for separation (e.g., `user-profile.tsx`)
- **Components**: Use PascalCase (e.g., `UserProfile.tsx`)
- **Functions**: Use camelCase (e.g., `getUserProfile`)
- **Constants**: Use UPPER_SNAKE_CASE (e.g., `MAX_STREAM_DURATION`)

---

## 11. Conclusion

This file structure is designed to make the **Stroomp Livestreaming Platform** easy to navigate, maintain, and extend. By following established conventions and organizing code logically, developers can quickly find what they need and understand how different parts of the application relate to each other. Regular reviews of this structure ensure it continues to meet the project's evolving needs.