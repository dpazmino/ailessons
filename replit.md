# Level Up | Better Youth

## Overview

Level Up is a gamified learning platform designed for youth education, specifically focused on AI education curriculum. The application provides a student-facing dashboard with XP tracking, skill trees, and lesson progress, alongside a teacher portal for monitoring class engagement. The platform features a 52-week video-based curriculum with separate tracks for students and teachers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, localStorage for user progress persistence
- **Styling**: Tailwind CSS v4 with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for interactive UI elements
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript compiled with tsx for development, esbuild for production
- **API Style**: RESTful JSON API endpoints under `/api/*`
- **Static Serving**: Express static middleware serves built frontend assets

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (via Neon serverless or standard pg)
- **Schema Location**: `shared/schema.ts` - contains users, lesson progress, and achievements tables
- **Validation**: Zod schemas generated from Drizzle schemas using drizzle-zod

### Key Design Patterns
- **Shared Types**: The `shared/` directory contains schema definitions used by both client and server
- **Path Aliases**: `@/` maps to client source, `@shared/` maps to shared modules
- **Progress Storage**: Dual storage approach - localStorage for immediate client-side feedback, database for persistent server-side tracking
- **XP/Level System**: XP earned per video (25 XP) and per lesson completion (100 XP), with level calculation based on total XP

### Application Structure
```
client/           # React frontend
  src/
    pages/        # Route components (StudentDashboard, TeacherPortal, LessonPage, SkillTreePage)
    components/   # Reusable UI components
    lib/          # Utilities, lessons data, mock data
server/           # Express backend
  routes.ts       # API endpoint definitions
  storage.ts      # Database access layer (IStorage interface)
  db.ts           # Database connection setup
shared/           # Shared between client and server
  schema.ts       # Drizzle schema definitions
```

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migrations stored in `/migrations` directory, push with `npm run db:push`

### Third-Party Services
- **Google Fonts**: Montserrat and Open Sans font families loaded via CDN
- **YouTube**: Embedded videos for lesson content (external links in lesson data)

### Key NPM Packages
- **@tanstack/react-query**: Server state management and data fetching
- **drizzle-orm / drizzle-zod**: Type-safe database operations with Zod validation
- **framer-motion**: Animation library for interactive elements
- **shadcn/ui components**: Full Radix UI primitive suite with custom styling
- **wouter**: Client-side routing
- **express-session / connect-pg-simple**: Session management (available but not fully implemented)