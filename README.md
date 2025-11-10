# Pharmacy API Coordination Platform

**Divalaser Software Solution**

A comprehensive full-stack web application designed to coordinate and manage multiple pharmacy service APIs through a unified platform. Built with modern web technologies and industry-standard security practices, this platform streamlines pharmacy operations including patient management, prescription tracking, inventory control, and API service coordination.

---

## Features

### Core Functionality

**Multi-Layer Authentication System** - The platform implements a hybrid authentication approach combining Manus OAuth for initial access with pharmacy-specific username/password credentials for enhanced security. All passwords are hashed using bcrypt with a cost factor of 12, and the system includes admin-controlled password reset functionality.

**Patient Management** - Comprehensive patient record system allowing healthcare providers to register new patients, track patient information including demographics and contact details, and maintain organized patient databases with search and filter capabilities.

**Prescription Management** - Full prescription lifecycle tracking with automated prescription number generation, medication dosage and quantity tracking, prescriber information management, prescription status monitoring (active, filled, expired), and refill tracking with expiration date management.

**Inventory Management** - Real-time inventory control featuring medication stock level monitoring, low stock alerts and notifications, supplier information tracking, dosage form categorization, and complete CRUD operations with inline editing capabilities.

**API Services Coordination** - Centralized management of external pharmacy service APIs including service health monitoring, endpoint configuration, API key management, service type categorization (prescription, inventory, patient, insurance, delivery), and activity logging.

### User Interface

The platform features a modern, responsive design with a professional sky blue color scheme. The interface includes a sticky horizontal navigation bar for quick access to all sections, professional healthcare imagery throughout the application, real-time statistics dashboard with key performance indicators, and comprehensive data tables with sorting and filtering capabilities.

---

## Technology Stack

### Frontend

The client-side application is built with **React 19** for the UI framework, **TypeScript** for type-safe development, **Tailwind CSS 4** for utility-first styling, **shadcn/ui** for pre-built accessible components, **tRPC** for end-to-end type-safe API calls, **Wouter** for lightweight routing, and **Sonner** for toast notifications.

### Backend

The server-side infrastructure utilizes **Node.js** with **Express 4** as the web framework, **tRPC 11** for type-safe API procedures, **Drizzle ORM** for database operations, **bcrypt** for password hashing, **MySQL/TiDB** as the database, and **SuperJSON** for seamless data serialization.

### Development Tools

The development environment includes **Vite** for fast build tooling, **pnpm** for efficient package management, **TypeScript** for static type checking, and **ESLint** for code quality enforcement.

---

## Installation

### Prerequisites

Before installing the pharmacy platform, ensure you have the following software installed on your system:

- Node.js version 18 or higher
- pnpm package manager (version 8 or higher)
- MySQL or TiDB database instance
- Git for version control

### Setup Instructions

**Clone the Repository**

```bash
git clone https://github.com/bertintshisuaka2/pharmacy-api-platform.git
cd pharmacy-api-platform
```

**Install Dependencies**

```bash
pnpm install
```

**Configure Environment Variables**

The platform uses environment variables for configuration. The following variables are automatically injected by the Manus platform:

- `DATABASE_URL` - MySQL/TiDB connection string
- `JWT_SECRET` - Session cookie signing secret
- `VITE_APP_TITLE` - Application title
- `VITE_APP_LOGO` - Application logo path
- `OAUTH_SERVER_URL` - OAuth authentication server URL
- `VITE_OAUTH_PORTAL_URL` - OAuth portal URL for frontend

**Initialize Database**

```bash
pnpm db:push
```

This command will create all necessary database tables and apply the schema defined in `drizzle/schema.ts`.

**Start Development Server**

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`.

---

## Usage

### Initial Setup

**OAuth Authentication** - When you first access the platform, you will be prompted to authenticate using Manus OAuth. Sign in with your Manus account credentials to proceed.

**Pharmacy Credentials Setup** - After OAuth authentication, you will be redirected to set up your pharmacy-specific credentials. Choose a unique pharmacy username (3-20 alphanumeric characters) and create a strong password (minimum 8 characters with uppercase, lowercase, and number).

**Access Dashboard** - Once credentials are set, you will be redirected to the pharmacy login page. Enter your pharmacy username and password to access the main dashboard.

### Daily Operations

**Dashboard Overview** - The dashboard provides real-time statistics including total API services, active patients, prescription count, and inventory items. Low stock alerts are prominently displayed for immediate attention.

**Managing Patients** - Navigate to the Patients section to add new patient records with complete demographic information, view and search existing patient records, and edit patient information as needed.

**Prescription Tracking** - Access the Prescriptions section to create new prescriptions with medication details, track prescription status and refills, monitor expiration dates, and manage prescriber information.

**Inventory Control** - Use the Inventory section to add new medication items with supplier details, update stock quantities and pricing, monitor low stock levels, and edit or remove inventory items.

**API Service Management** - The API Services section allows you to register external pharmacy service APIs, configure endpoints and authentication, monitor service health and status, and view API activity logs.

### Administrative Functions

**Password Reset** - Administrators can reset user passwords by navigating to `/admin/reset-password`, entering the user's pharmacy username, and setting a new password that meets security requirements.

**User Management** - Admins have elevated privileges to manage all users, reset passwords, and access administrative functions throughout the platform.

---

## Security

### Authentication Architecture

The platform implements a multi-layered security approach. The primary layer uses Manus OAuth for initial user authentication, providing enterprise-grade security for platform access. The secondary layer adds pharmacy-specific credentials with username/password authentication, creating an additional security boundary for sensitive pharmacy data.

### Password Security

All passwords are processed through bcrypt hashing with a cost factor of 12, ensuring computational resistance against brute-force attacks. The system enforces strong password requirements including a minimum of 8 characters, at least one uppercase letter, at least one lowercase letter, and at least one numeric digit. Password validation occurs both on the client side for immediate feedback and server side for security enforcement.

### Session Management

User sessions are managed through secure HTTP-only cookies that cannot be accessed via JavaScript. Pharmacy authentication state is maintained in session storage and cleared upon logout. The system includes automatic session validation on protected routes and requires re-authentication after session expiration.

### Data Protection

The platform implements several data protection measures including parameterized database queries to prevent SQL injection, input validation and sanitization on all user inputs, CORS configuration for API security, and HTTPS enforcement for all production deployments.

---

## Project Structure

```
pharmacy-api-platform/
├── client/                      # Frontend application
│   ├── public/                  # Static assets
│   │   ├── hero-health.jpg      # Hero section image
│   │   ├── pharmacist-full.jpg  # Pharmacist photo
│   │   ├── patients-section.jpg # Patients section image
│   │   ├── prescriptions-section.jpg
│   │   ├── inventory-section.jpg
│   │   └── api-services-section.jpg
│   └── src/
│       ├── components/          # Reusable UI components
│       │   ├── ui/              # shadcn/ui components
│       │   ├── DashboardLayout.tsx
│       │   ├── PharmacyAuthGuard.tsx
│       │   └── PinProtected.tsx
│       ├── pages/               # Page components
│       │   ├── Dashboard.tsx
│       │   ├── ApiServices.tsx
│       │   ├── Patients.tsx
│       │   ├── Prescriptions.tsx
│       │   ├── Inventory.tsx
│       │   ├── PharmacySetup.tsx
│       │   ├── PharmacyLogin.tsx
│       │   └── AdminPasswordReset.tsx
│       ├── lib/                 # Utility libraries
│       │   └── trpc.ts          # tRPC client configuration
│       ├── App.tsx              # Main application component
│       └── index.css            # Global styles
├── server/                      # Backend application
│   ├── _core/                   # Core server functionality
│   ├── db.ts                    # Database query functions
│   ├── routers.ts               # tRPC route definitions
│   └── pharmacyAuth.ts          # Authentication helpers
├── drizzle/                     # Database schema and migrations
│   └── schema.ts                # Database table definitions
├── shared/                      # Shared types and constants
├── authentication-wireframe.md  # Auth system wireframes
├── api-specification.md         # API endpoint specifications
└── README.md                    # This file
```

---

## API Documentation

### Authentication Endpoints

**Check Credentials Status**
```typescript
trpc.pharmacyAuth.hasCredentials.useQuery()
// Returns: { hasCredentials: boolean }
```

**Set Pharmacy Credentials**
```typescript
trpc.pharmacyAuth.setCredentials.useMutation({
  username: string,  // 3-20 alphanumeric characters
  password: string   // Min 8 chars, uppercase, lowercase, number
})
// Returns: { success: boolean }
```

**Verify Login**
```typescript
trpc.pharmacyAuth.verify.useMutation({
  username: string,
  password: string
})
// Returns: { success: boolean, userId: number }
```

**Admin Reset Password**
```typescript
trpc.pharmacyAuth.adminResetPassword.useMutation({
  username: string,
  newPassword: string
})
// Returns: { success: boolean }
// Requires: Admin role
```

### Patient Management Endpoints

**List All Patients**
```typescript
trpc.patients.list.useQuery()
// Returns: Patient[]
```

**Create Patient**
```typescript
trpc.patients.create.useMutation({
  firstName: string,
  lastName: string,
  email?: string,
  phone?: string,
  dateOfBirth?: string  // Format: YYYY-MM-DD
})
// Returns: Insert result
```

### Prescription Management Endpoints

**List All Prescriptions**
```typescript
trpc.prescriptions.list.useQuery()
// Returns: Prescription[]
```

**Create Prescription**
```typescript
trpc.prescriptions.create.useMutation({
  patientId: number,
  medication: string,
  dosage?: string,
  quantity?: number,
  prescribedBy?: string
})
// Returns: Insert result
```

### Inventory Management Endpoints

**List All Inventory Items**
```typescript
trpc.inventory.list.useQuery()
// Returns: InventoryItem[]
```

**Create Inventory Item**
```typescript
trpc.inventory.create.useMutation({
  medicationName: string,
  quantity: number,
  supplier: string
})
// Returns: Insert result
```

**Update Inventory Item**
```typescript
trpc.inventory.update.useMutation({
  id: number,
  medicationName?: string,
  quantity?: number,
  supplier?: string
})
// Returns: Update result
```

---

## Database Schema

### Users Table

The users table stores both OAuth and pharmacy authentication information:

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key, auto-increment |
| openId | VARCHAR(64) | Manus OAuth identifier, unique |
| name | TEXT | User's full name |
| email | VARCHAR(320) | User's email address |
| role | ENUM | User role: 'user' or 'admin' |
| pharmacyUsername | VARCHAR(20) | Pharmacy-specific username, unique |
| pharmacyPasswordHash | VARCHAR(255) | Bcrypt hashed password |
| pharmacyCredentialsSet | INT | Boolean flag (0 or 1) |
| createdAt | TIMESTAMP | Account creation timestamp |
| updatedAt | TIMESTAMP | Last update timestamp |
| lastSignedIn | TIMESTAMP | Last login timestamp |

### Patients Table

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key, auto-increment |
| firstName | VARCHAR(100) | Patient's first name |
| lastName | VARCHAR(100) | Patient's last name |
| dateOfBirth | DATE | Patient's date of birth |
| email | VARCHAR(320) | Patient's email address |
| phone | VARCHAR(20) | Patient's phone number |
| address | TEXT | Patient's address |
| insuranceProvider | VARCHAR(255) | Insurance company name |
| insurancePolicyNumber | VARCHAR(100) | Insurance policy number |
| createdAt | TIMESTAMP | Record creation timestamp |
| updatedAt | TIMESTAMP | Last update timestamp |

### Prescriptions Table

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key, auto-increment |
| prescriptionNumber | VARCHAR(50) | Unique prescription identifier |
| patientId | INT | Foreign key to patients table |
| medication | VARCHAR(255) | Medication name |
| dosage | VARCHAR(100) | Dosage information |
| quantity | INT | Quantity prescribed |
| refills | INT | Number of refills allowed |
| prescribedBy | VARCHAR(255) | Prescriber's name |
| prescribedDate | DATE | Date prescribed |
| expiryDate | DATE | Prescription expiry date |
| status | ENUM | Status: 'active', 'filled', 'expired', 'cancelled' |
| createdAt | TIMESTAMP | Record creation timestamp |
| updatedAt | TIMESTAMP | Last update timestamp |

### Inventory Table

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key, auto-increment |
| medicationName | VARCHAR(255) | Medication name |
| ndcCode | VARCHAR(20) | National Drug Code |
| dosageForm | VARCHAR(100) | Form: tablet, capsule, liquid, etc. |
| strength | VARCHAR(50) | Medication strength |
| quantity | INT | Current stock quantity |
| unitPrice | DECIMAL(10,2) | Price per unit |
| supplier | VARCHAR(255) | Supplier name |
| expiryDate | DATE | Expiration date |
| reorderLevel | INT | Minimum stock level for reorder |
| status | ENUM | Status: 'in_stock', 'low_stock', 'out_of_stock', 'expired' |
| createdAt | TIMESTAMP | Record creation timestamp |
| updatedAt | TIMESTAMP | Last update timestamp |

---

## Development

### Running in Development Mode

To start the development server with hot module replacement:

```bash
pnpm dev
```

The frontend will be available at `http://localhost:3000` and the backend API at `http://localhost:3000/api`.

### Database Migrations

When you modify the database schema in `drizzle/schema.ts`, apply the changes using:

```bash
pnpm db:push
```

This command synchronizes your database with the schema definition without creating migration files.

### Code Quality

The project includes ESLint for code quality enforcement. Run the linter with:

```bash
pnpm lint
```

### Building for Production

To create an optimized production build:

```bash
pnpm build
```

The built files will be output to the `dist` directory.

---

## Deployment

The pharmacy platform is designed to be deployed on the Manus platform, which provides automatic environment configuration, database provisioning, OAuth integration, and SSL certificate management. To deploy your application, create a checkpoint in the Manus interface and click the Publish button in the Management Dashboard.

For custom deployments outside of Manus, ensure you configure all required environment variables, set up a MySQL or TiDB database instance, configure OAuth authentication providers, enable HTTPS with valid SSL certificates, and implement proper backup and monitoring solutions.

---

## Contributing

Contributions to the pharmacy platform are welcome. When contributing, please follow these guidelines:

Fork the repository and create a feature branch from the main branch. Write clear, descriptive commit messages that explain the changes made. Ensure all tests pass and code quality checks succeed before submitting. Add or update documentation for any new features or API changes. Submit a pull request with a detailed description of your changes.

---

## License

This project is proprietary software developed by Divalaser Software Solution. All rights reserved. Unauthorized copying, modification, distribution, or use of this software is strictly prohibited without explicit written permission from Divalaser Software Solution.

---

## Support

For technical support, bug reports, or feature requests, please contact:

**Divalaser Software Solution**
- Email: bertintshisuaka@hotmail.com
- GitHub: https://github.com/bertintshisuaka2

For platform-specific issues related to Manus hosting, visit https://help.manus.im

---

## Acknowledgments

This pharmacy platform was built using modern web technologies and best practices from the development community. Special thanks to the teams behind React, TypeScript, Tailwind CSS, tRPC, Drizzle ORM, and all other open-source projects that made this platform possible.

---

**Version**: 1.0.0  
**Last Updated**: January 2025  
**Author**: Divalaser Software Solution
