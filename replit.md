# Overview

Navagranav AR is a comprehensive spiritual and cultural mobile application designed for pilgrims visiting Ujjain's sacred temples. The app combines traditional temple navigation with modern AR technology, historical storytelling, and event management. Built as a full-stack web application with React frontend and Express.js backend, it provides an immersive digital pilgrimage experience with multilingual support (English, Hindi, Marathi) and real-time features for crowd management and navigation assistance.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with React 18 and TypeScript, utilizing a component-based architecture with the following key design decisions:

- **UI Framework**: Implements shadcn/ui component library with Radix UI primitives for accessibility and consistency
- **Styling**: Uses Tailwind CSS with custom spiritual color palette (saffron, gold, orange themes) and Devanagari font support
- **Routing**: File-based routing with wouter for lightweight client-side navigation
- **State Management**: React Query (TanStack Query) for server state management with optimistic updates and caching
- **Mobile-First Design**: Responsive design optimized for mobile devices with bottom navigation and touch-friendly interfaces
- **Theme System**: Custom design tokens for spiritual aesthetics with CSS custom properties

## Backend Architecture
The server follows RESTful API design patterns with Express.js and TypeScript:

- **API Structure**: Resource-based endpoints for temples, stories, events, and user data
- **Route Organization**: Centralized route registration with modular endpoint handlers
- **Error Handling**: Global error middleware with structured error responses
- **Request Logging**: Custom middleware for API request/response logging and performance monitoring

## Database Layer
Uses Drizzle ORM with PostgreSQL for type-safe database operations:

- **Schema Definition**: Strongly typed schema definitions with Zod validation
- **Connection Management**: Connection pooling with Neon serverless PostgreSQL
- **Data Models**: Comprehensive schemas for users, temples, stories, events, favorites, and crowd reporting
- **Migration System**: Drizzle Kit for database schema migrations and version control

## Authentication System
Implements OpenID Connect (OIDC) authentication with Replit's auth service:

- **Session Management**: PostgreSQL-based session storage with connect-pg-simple
- **User Profile**: Automatic user creation and profile management
- **Security**: HTTP-only cookies with CSRF protection and secure session handling
- **Authorization**: Route-level authentication middleware for protected endpoints

## Core Features Architecture

### Temple Navigation System
- Real-time temple data with crowd level tracking
- Geographic coordinates storage for mapping integration
- Multi-language temple information (English, Hindi, Marathi)
- Rating and review system integration

### AR Integration Framework  
- AR overlay system for navigation assistance
- POI (Point of Interest) marker management
- Camera-based navigation with directional guidance
- Real-time distance calculations and routing

### Historical Content Management
- Multi-language story content with audio support
- Temple-specific historical narratives
- Audio player integration with language switching
- Content categorization and tagging system

### Event Management System
- Event lifecycle management (upcoming, ongoing, ended)
- User registration and attendance tracking
- Real-time event updates and notifications
- Category-based event organization

### Crowd Intelligence
- Real-time crowd reporting system
- Wait time predictions and updates
- User-generated crowd data collection
- Historical crowd pattern analysis

# External Dependencies

## Core Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Replit Auth**: OpenID Connect authentication service for user management
- **Vite**: Frontend build tooling with hot module replacement and optimization

## UI and Styling
- **Radix UI**: Accessible component primitives for dialogs, dropdowns, and form controls
- **Tailwind CSS**: Utility-first CSS framework with custom spiritual design tokens
- **Lucide Icons**: Comprehensive icon library for consistent visual elements
- **Google Fonts**: Web font loading for Inter and Noto Sans Devanagari typography

## Development and Build Tools
- **TypeScript**: Static type checking across frontend and backend
- **ESBuild**: Fast bundling for production server builds
- **PostCSS**: CSS processing with Tailwind CSS integration
- **TSX**: TypeScript execution for development server runtime

## Data Management
- **TanStack React Query**: Server state management with caching and synchronization
- **Drizzle ORM**: Type-safe database operations with PostgreSQL
- **Zod**: Runtime type validation and schema parsing

## Session and State
- **Express Session**: Server-side session management with PostgreSQL storage
- **Connect PG Simple**: PostgreSQL session store adapter for Express
- **Memoizee**: Function memoization for performance optimization

## Planned Integrations
- **Google Maps API**: For advanced mapping and navigation features
- **WebRTC**: For live streaming of temple events and rituals
- **Push Notifications**: For event reminders and crowd alerts
- **Audio Streaming**: For multilingual story narration and temple sounds