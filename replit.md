# PackVision - AI-Driven Application Packaging Management

## Overview

PackVision is an enterprise-grade web application designed for AI-driven application packaging and deployment management across large-scale VM infrastructure. The system manages over 1 million VMs across UK regions, providing comprehensive automation for software packaging, deployment tracking, and cost optimization. Built with modern web technologies, it features a sophisticated dashboard interface with real-time metrics, AI automation controls, and detailed analytics for enterprise IT operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**: React with TypeScript, utilizing a modern component-based architecture with the following key design decisions:

- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessible, customizable interface components
- **Styling**: Tailwind CSS with CSS variables for theming, supporting both light and dark modes
- **State Management**: React Query (@tanstack/react-query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds

**Component Structure**: The frontend follows a modular component architecture with dedicated components for:
- Dashboard metrics and real-time monitoring
- Application management tables and forms
- AI automation control panels
- Infrastructure monitoring and visualization
- Analytics charts and reporting interfaces

### Backend Architecture

**Server Framework**: Express.js with TypeScript providing RESTful API endpoints for:
- Dashboard metrics aggregation
- Application CRUD operations
- VM instance management
- AI automation configuration
- Deployment log tracking

**Storage Layer**: The application uses an abstract storage interface pattern allowing for flexible data persistence:
- Interface-based storage design for easy database swapping
- In-memory storage implementation for development
- Prepared for PostgreSQL integration via Drizzle ORM

**API Design**: RESTful endpoints organized by feature domains (applications, VMs, AI automations, deployment logs) with consistent error handling and request logging middleware.

### Data Storage Solutions

**Database Schema**: Designed with Drizzle ORM for PostgreSQL, featuring:
- **Users Table**: Authentication and role-based access control
- **Applications Table**: Software package tracking with AI confidence scoring
- **VM Instances Table**: Infrastructure monitoring across UK regions
- **AI Automations Table**: Configuration management for AI services
- **Deployment Logs Table**: Audit trail and monitoring data

**Schema Design Philosophy**: The database schema supports enterprise-scale operations with proper relationships, indexing considerations, and audit trails for compliance requirements.

### Authentication and Authorization

**Security Model**: Role-based access control system with:
- User authentication and session management
- Multi-role support (admin, engineer, viewer)
- Secure API endpoints with proper authorization checks

### External Dependencies

**Third-Party Services**:
- **Neon Database**: Serverless PostgreSQL database hosting (@neondatabase/serverless)
- **Azure OpenAI**: AI automation and intelligent packaging decisions
- **GitHub Copilot**: Code generation and automation assistance
- **Microsoft Intune**: Enterprise device and application management integration
- **SCCM**: System Center Configuration Manager for deployment orchestration

**UI Component Libraries**:
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Recharts**: Data visualization and analytics charting
- **Lucide React**: Modern icon system for consistent visual language

**Development Tools**:
- **Drizzle Kit**: Database migrations and schema management
- **React Hook Form**: Form state management and validation
- **Date-fns**: Date manipulation and formatting utilities
- **Class Variance Authority**: Utility for creating type-safe component variants

**Infrastructure**:
- **Vite**: Build tool with hot module replacement and optimized bundling
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **TypeScript**: Type safety across the entire application stack