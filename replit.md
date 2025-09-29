# Overview

This is a dental service order form application built with React and Express. The system allows dentists and dental laboratory technicians to create detailed work orders for dental procedures. The application features a responsive web interface for capturing patient information, tooth selection, and comprehensive configuration options for each selected tooth including materials, colors, work types, and technical specifications.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and burgundy color scheme
- **Form Management**: React Hook Form with Zod validation for type-safe form handling
- **State Management**: TanStack React Query for server state and local React state for UI interactions
- **Routing**: Wouter for lightweight client-side routing
- **Data Persistence**: LocalStorage for auto-save functionality to prevent data loss

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: TSX for TypeScript execution with hot reload
- **Build**: ESBuild for production bundling
- **API Design**: RESTful endpoints under `/api` prefix

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Management**: Centralized schema definitions in `/shared` directory
- **Validation**: Zod schemas for runtime type checking and API validation
- **Migrations**: Drizzle Kit for database schema migrations

## Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon serverless database
- **Session Storage**: Connect-pg-simple for PostgreSQL-backed sessions
- **Temporary Storage**: In-memory storage for development (MemStorage class)
- **Client Persistence**: Browser localStorage for form auto-save

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL store
- **Security**: Basic request/response logging middleware
- **Error Handling**: Centralized error handling with proper HTTP status codes

## Form Architecture
- **Multi-step Process**: Patient info → tooth selection → individual tooth configuration
- **Dynamic Fields**: Conditional field rendering based on work type selections
- **Auto-save**: Persistent form state in localStorage with periodic updates
- **Validation**: Client-side and server-side validation using shared Zod schemas

## Component Structure
- **Reusable UI**: shadcn/ui component library with custom theming
- **Form Components**: Specialized components for tooth selection and configuration
- **Layout**: Card-based design with clear visual hierarchy
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Database toolkit and query builder
- **connect-pg-simple**: PostgreSQL session store

## UI Framework
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library

## Development Tools
- **Vite**: Build tool with React plugin and runtime error overlay
- **TypeScript**: Static type checking
- **ESBuild**: Fast bundler for production builds
- **Replit Integration**: Development environment plugins

## Form and Validation
- **React Hook Form**: Form state management
- **Zod**: Schema validation library
- **TanStack React Query**: Server state management

## Date and Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx & class-variance-authority**: Conditional CSS class utilities
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel component