# Overview

This project is a full-stack web application for Netora Investment (Pvt) Ltd, an education technology startup based in Zimbabwe. The application serves as a marketing website for ScholarMate, their flagship digital learning platform designed for secondary and advanced level students in Africa. The project demonstrates modern web development practices with a React-based frontend showcasing the company's mission to democratize quality education across underserved regions through innovative digital solutions.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with React and TypeScript, utilizing a component-based architecture. The application uses Vite as the build tool and development server, providing fast hot module replacement and optimized builds. The UI components are built with shadcn/ui, a modern component library based on Radix UI primitives, providing accessible and customizable components styled with Tailwind CSS.

The frontend follows a page-based routing system using Wouter for client-side navigation. The main application structure includes:
- A single-page layout with multiple sections (Hero, About, Features, ScholarMate, Testimonials, Contact)
- Reusable UI components organized in a clear hierarchy
- Custom styling with Tailwind CSS and CSS variables for theming
- Interactive animations and effects using particles.js and GSAP

## Backend Architecture
The server is built with Express.js and TypeScript, following a modular architecture pattern. The backend implements:
- RESTful API structure with route registration system
- Middleware for request logging and error handling
- Development and production environment configurations
- Static file serving for the built frontend

The server uses a layered architecture with separate concerns for routing, storage, and application logic. The storage layer includes an interface-based design allowing for easy switching between different storage implementations.

## Data Storage Solutions
The application is configured to use PostgreSQL as the primary database with Drizzle ORM for type-safe database operations. The schema is defined using Drizzle's schema definition system, providing:
- Type-safe database queries and mutations
- Database migration support through drizzle-kit
- Environment-based database configuration
- Connection to Neon Database for cloud PostgreSQL hosting

Currently, the application includes a basic user schema with username and password fields, along with a memory-based storage implementation for development purposes.

## Authentication and Authorization
The project includes foundational structures for user authentication with:
- User schema definition with unique username constraints
- Password handling capabilities
- Session management preparation (with connect-pg-simple for PostgreSQL-based sessions)
- Storage interface methods for user CRUD operations

## External Dependencies
- **Database**: Neon Database (@neondatabase/serverless) for cloud PostgreSQL hosting
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **UI Framework**: React with shadcn/ui component library and Radix UI primitives
- **Styling**: Tailwind CSS with custom design system and CSS variables
- **Animation**: GSAP and particles.js for interactive visual effects
- **Form Handling**: React Hook Form with Zod schema validation
- **State Management**: TanStack Query for server state management
- **Build Tools**: Vite for development and production builds with ESBuild for server bundling
- **Development**: TypeScript for type safety, tsx for development server execution
- **Deployment**: Configured for Replit hosting with custom error handling and runtime overlays