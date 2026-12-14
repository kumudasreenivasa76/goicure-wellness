# GoiRetreat Platform - Complete Architecture & Documentation

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Technology Stack](#2-technology-stack)
3. [System Architecture](#3-system-architecture)
4. [Database Schema](#4-database-schema)
5. [Authentication & Authorization](#5-authentication--authorization)
6. [Role-Based Access Control (RBAC)](#6-role-based-access-control-rbac)
7. [Frontend Architecture](#7-frontend-architecture)
8. [Page Structure](#8-page-structure)
9. [Component Library](#9-component-library)
10. [State Management](#10-state-management)
11. [API Integration](#11-api-integration)
12. [User Flows](#12-user-flows)
13. [Partner Dashboard](#13-partner-dashboard)
14. [Guest Dashboard](#14-guest-dashboard)
15. [Search & Discovery](#15-search--discovery)
16. [Booking System](#16-booking-system)
17. [Payment Integration](#17-payment-integration)
18. [File Storage](#18-file-storage)
19. [Edge Functions](#19-edge-functions)
20. [Security Considerations](#20-security-considerations)
21. [Performance Optimization](#21-performance-optimization)
22. [SEO Strategy](#22-seo-strategy)
23. [Analytics & Tracking](#23-analytics--tracking)
24. [Error Handling](#24-error-handling)
25. [Testing Strategy](#25-testing-strategy)
26. [Deployment Architecture](#26-deployment-architecture)
27. [Environment Configuration](#27-environment-configuration)
28. [Third-Party Integrations](#28-third-party-integrations)
29. [Future Roadmap](#29-future-roadmap)
30. [Appendix](#30-appendix)

---

## 1. Executive Summary

### 1.1 Platform Overview

GoiRetreat is a comprehensive wellness retreat marketplace connecting travelers with retreat centers, yoga studios, and wellness practitioners worldwide. The platform serves three primary user types:

- **Guests/Travelers**: Individuals seeking wellness experiences
- **Partners**: Retreat centers, yoga instructors, and wellness providers
- **Administrators**: Platform operators managing the marketplace

### 1.2 Core Value Propositions

| User Type | Value Proposition |
|-----------|-------------------|
| Guests | AI-powered retreat matching, curated wellness experiences, secure booking |
| Partners | Global exposure, automated booking management, analytics dashboard |
| Admins | Comprehensive oversight, revenue tracking, quality control |

### 1.3 Key Features

```
┌─────────────────────────────────────────────────────────────────┐
│                     GoiRetreat Platform                         │
├─────────────────────────────────────────────────────────────────┤
│  Guest Features          │  Partner Features                    │
│  ─────────────────────   │  ─────────────────────────────────   │
│  • Search & Discovery    │  • Retreat Management                │
│  • AI Recommendations    │  • Booking Management                │
│  • Secure Booking        │  • Revenue Analytics                 │
│  • Wishlist              │  • Team Management                   │
│  • Reviews & Ratings     │  • Content Management                │
│  • User Dashboard        │  • Instructor Profiles               │
│                          │  • Live Events                       │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Technology Stack

### 2.1 Frontend Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.3.1 | UI Framework |
| TypeScript | Latest | Type Safety |
| Vite | Latest | Build Tool |
| Tailwind CSS | Latest | Styling |
| Framer Motion | 12.x | Animations |
| React Router | 6.x | Routing |
| TanStack Query | 5.x | Data Fetching |
| Zod | 4.x | Validation |

### 2.2 Backend Stack

| Technology | Purpose |
|------------|---------|
| Supabase | Backend-as-a-Service |
| PostgreSQL | Database |
| Edge Functions | Serverless Logic |
| Row Level Security | Data Protection |

### 2.3 UI Component Libraries

```typescript
// Core UI Dependencies
@radix-ui/react-* // Headless UI primitives
shadcn/ui          // Pre-built components
lucide-react       // Icons
recharts           // Charts & Analytics
mapbox-gl          // Maps Integration
```

### 2.4 Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                                │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │
│  │   React     │  │  React      │  │   Framer    │  │  TanStack   │ │
│  │   Router    │  │  Components │  │   Motion    │  │   Query     │ │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         SUPABASE CLIENT                               │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  @supabase/supabase-js - Authentication, Realtime, Storage      │ │
│  └─────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         SUPABASE BACKEND                              │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────────┐ │
│  │ PostgreSQL │  │   Auth     │  │  Storage   │  │ Edge Functions │ │
│  │  Database  │  │  Service   │  │  Buckets   │  │   (Deno)       │ │
│  └────────────┘  └────────────┘  └────────────┘  └────────────────┘ │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │              Row Level Security (RLS) Policies                  │ │
│  └─────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 3. System Architecture

### 3.1 High-Level Architecture

```
                    ┌─────────────────────────────────────┐
                    │         CDN (Lovable Edge)          │
                    │   Static Assets, Global Caching     │
                    └─────────────────────────────────────┘
                                      │
                    ┌─────────────────────────────────────┐
                    │        React SPA Application        │
                    │   Client-Side Rendering (CSR)       │
                    └─────────────────────────────────────┘
                                      │
           ┌──────────────────────────┼──────────────────────────┐
           │                          │                          │
           ▼                          ▼                          ▼
┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐
│   Supabase Auth     │  │  Supabase Database  │  │  Supabase Storage   │
│                     │  │                     │  │                     │
│ • Email/Password    │  │ • PostgreSQL 15     │  │ • retreat-images    │
│ • OAuth (Google)    │  │ • Real-time         │  │ • User Uploads      │
│ • Magic Links       │  │ • RLS Policies      │  │ • Documents         │
└─────────────────────┘  └─────────────────────┘  └─────────────────────┘
                                      │
                    ┌─────────────────────────────────────┐
                    │       Supabase Edge Functions       │
                    │                                     │
                    │ • analyze-intake (AI Matching)      │
                    │ • validate-email (ZeroBounce)       │
                    │ • wellness-chat (AI Assistant)      │
                    └─────────────────────────────────────┘
```

### 3.2 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           DATA FLOW                                      │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  User Action          State Update         API Call          Database   │
│  ───────────          ────────────         ────────          ────────   │
│                                                                          │
│  ┌──────────┐        ┌──────────┐        ┌──────────┐      ┌──────────┐│
│  │  Click   │───────▶│  React   │───────▶│ TanStack │─────▶│ Supabase ││
│  │  Event   │        │  State   │        │  Query   │      │ Database ││
│  └──────────┘        └──────────┘        └──────────┘      └──────────┘│
│       │                    │                   │                  │     │
│       │                    │                   │                  │     │
│       │              ┌─────▼─────┐       ┌─────▼─────┐      ┌─────▼────┐│
│       │              │   UI      │       │  Cache    │      │   RLS    ││
│       │              │  Update   │◀──────│  Update   │◀─────│  Check   ││
│       │              └───────────┘       └───────────┘      └──────────┘│
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 3.3 Component Communication

```typescript
// Context Providers Hierarchy
<QueryClientProvider>
  <AuthProvider>
    <TooltipProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </TooltipProvider>
  </AuthProvider>
</QueryClientProvider>
```

---

## 4. Database Schema

### 4.1 Entity Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         DATABASE SCHEMA                                  │
└─────────────────────────────────────────────────────────────────────────┘

┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   profiles   │     │ organizations│     │   retreats   │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id (PK)      │     │ id (PK)      │     │ id (PK)      │
│ email        │     │ name         │◄────│ org_id (FK)  │
│ full_name    │     │ owner_id(FK) │     │ title        │
│ phone        │     │ website      │     │ description  │
│ avatar_url   │     │ email        │     │ category     │
│ created_at   │     │ status       │     │ price_min    │
│ updated_at   │     │ created_at   │     │ price_max    │
└──────────────┘     └──────────────┘     │ location_*   │
       │                    │              │ duration_*   │
       │                    │              │ status       │
       ▼                    ▼              └──────────────┘
┌──────────────┐     ┌──────────────┐            │
│  user_roles  │     │  org_members │            │
├──────────────┤     ├──────────────┤            │
│ id (PK)      │     │ id (PK)      │            ▼
│ user_id (FK) │     │ org_id (FK)  │     ┌──────────────┐
│ role (enum)  │     │ user_id (FK) │     │retreat_rooms │
└──────────────┘     │ role (enum)  │     ├──────────────┤
                     │ status       │     │ id (PK)      │
                     └──────────────┘     │ retreat_id   │
                                          │ room_name    │
┌──────────────┐     ┌──────────────┐     │ room_type    │
│   bookings   │     │retreat_sess  │     │ base_price   │
├──────────────┤     ├──────────────┤     │ max_guests   │
│ id (PK)      │     │ id (PK)      │     └──────────────┘
│ user_id (FK) │     │ retreat_id   │
│ retreat_id   │◄────│ start_date   │
│ session_id   │     │ end_date     │
│ status       │     │ price        │
│ total_amount │     │ avail_spots  │
│ created_at   │     └──────────────┘
└──────────────┘
       │
       ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   reviews    │     │  wishlists   │     │ instructors  │
├──────────────┤     ├──────────────┤     ├──────────────┤
│ id (PK)      │     │ id (PK)      │     │ id (PK)      │
│ user_id (FK) │     │ user_id (FK) │     │ org_id (FK)  │
│ retreat_id   │     │ retreat_id   │     │ name         │
│ rating       │     │ created_at   │     │ role         │
│ comment      │     └──────────────┘     │ short_bio    │
│ created_at   │                          │ credentials  │
└──────────────┘                          │ specialties  │
                                          └──────────────┘
```

### 4.2 Core Tables

#### profiles
```sql
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

#### organizations
```sql
CREATE TABLE public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  owner_id UUID NOT NULL,
  website TEXT,
  email TEXT,
  phone TEXT,
  logo_url TEXT,
  description TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

#### retreats
```sql
CREATE TABLE public.retreats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES organizations(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  price_min DECIMAL NOT NULL,
  price_max DECIMAL NOT NULL,
  currency TEXT DEFAULT 'USD',
  location_city TEXT NOT NULL,
  location_country TEXT NOT NULL,
  duration_days INTEGER NOT NULL,
  max_participants INTEGER NOT NULL,
  status TEXT DEFAULT 'draft',
  featured BOOLEAN DEFAULT false,
  rating DECIMAL,
  review_count INTEGER DEFAULT 0,
  -- 50+ additional fields for comprehensive retreat data
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
```

### 4.3 ENUM Types

```sql
-- User Roles (App-level)
CREATE TYPE app_role AS ENUM ('admin', 'provider', 'patient');

-- Platform Roles (Organization-level)
CREATE TYPE platform_role AS ENUM (
  'account_owner',
  'retreat_manager',
  'content_editor',
  'finance_manager',
  'facilitator',
  'onsite_staff',
  'guest',
  'group_booker',
  'platform_admin',
  'trust_safety_admin',
  'support_agent',
  'super_admin'
);

-- Instructor Roles
CREATE TYPE instructor_role AS ENUM (
  'lead_instructor',
  'yoga_teacher',
  'meditation_guide',
  'breathwork_facilitator',
  'sound_healing_practitioner',
  'wellness_coach',
  'ayurvedic_practitioner',
  'fitness_trainer',
  'guest_teacher',
  'retreat_founder',
  'other'
);
```

### 4.4 Database Functions

```sql
-- Check if user has a specific role
CREATE FUNCTION has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$ LANGUAGE sql SECURITY DEFINER;

-- Check organization-level permissions
CREATE FUNCTION has_org_permission(_user_id UUID, _org_id UUID, _permission TEXT)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM organization_members om
    JOIN role_permissions rp ON om.role = rp.role
    JOIN permissions p ON rp.permission_id = p.id
    WHERE om.user_id = _user_id 
    AND om.organization_id = _org_id
    AND p.name = _permission
  )
$$ LANGUAGE sql SECURITY DEFINER;
```

---

## 5. Authentication & Authorization

### 5.1 Authentication Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      AUTHENTICATION FLOWS                                │
└─────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│ EMAIL/PASSWORD SIGNUP                                                     │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌─────────┐    ┌──────────┐    ┌─────────────┐    ┌──────────────────┐ │
│  │  User   │───▶│  Signup  │───▶│  Supabase   │───▶│  Verification    │ │
│  │  Form   │    │  Request │    │  Auth       │    │  Email Sent      │ │
│  └─────────┘    └──────────┘    └─────────────┘    └──────────────────┘ │
│                                        │                                  │
│                                        ▼                                  │
│                               ┌─────────────────┐                        │
│                               │ Profile Created │                        │
│                               │ (via Trigger)   │                        │
│                               └─────────────────┘                        │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│ GOOGLE OAUTH                                                              │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌─────────┐    ┌──────────┐    ┌─────────────┐    ┌──────────────────┐ │
│  │  User   │───▶│  OAuth   │───▶│  Google     │───▶│  Callback to     │ │
│  │  Click  │    │  Redirect│    │  Consent    │    │  Supabase        │ │
│  └─────────┘    └──────────┘    └─────────────┘    └──────────────────┘ │
│                                                             │             │
│                                                             ▼             │
│                                                    ┌────────────────┐    │
│                                                    │ Session Created│    │
│                                                    │ Redirect to App│    │
│                                                    └────────────────┘    │
└──────────────────────────────────────────────────────────────────────────┘
```

### 5.2 AuthContext Implementation

```typescript
// src/contexts/AuthContext.tsx
interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, metadata?: object) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  signInWithGoogle: () => Promise<{ error: Error | null }>;
}

// Key Implementation Details:
// 1. Uses onAuthStateChange listener
// 2. Persists session in localStorage
// 3. Auto-refreshes tokens
// 4. Handles OAuth callbacks
```

### 5.3 Protected Routes

```typescript
// Pattern for protecting routes
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <PatientDashboard />
    </ProtectedRoute>
  } 
/>

// ProtectedRoute Component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/auth" />;
  
  return children;
};
```

---

## 6. Role-Based Access Control (RBAC)

### 6.1 Role Hierarchy

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         ROLE HIERARCHY                                   │
└─────────────────────────────────────────────────────────────────────────┘

                        ┌─────────────────┐
                        │   Super Admin   │
                        │  (Full Access)  │
                        └────────┬────────┘
                                 │
            ┌────────────────────┼────────────────────┐
            │                    │                    │
            ▼                    ▼                    ▼
    ┌───────────────┐   ┌───────────────┐   ┌───────────────┐
    │Platform Admin │   │Trust & Safety │   │Support Agent  │
    │               │   │    Admin      │   │               │
    └───────┬───────┘   └───────────────┘   └───────────────┘
            │
            ▼
    ┌───────────────┐
    │Account Owner  │ (Organization Level)
    └───────┬───────┘
            │
    ┌───────┴───────┬───────────────┬───────────────┐
    │               │               │               │
    ▼               ▼               ▼               ▼
┌─────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐
│Retreat  │  │ Content   │  │ Finance   │  │Facilitator│
│Manager  │  │ Editor    │  │ Manager   │  │           │
└─────────┘  └───────────┘  └───────────┘  └───────────┘
                                                 │
                                                 ▼
                                          ┌───────────┐
                                          │Onsite     │
                                          │Staff      │
                                          └───────────┘
```

### 6.2 Permission Matrix

| Permission | Account Owner | Retreat Manager | Content Editor | Finance | Facilitator | Onsite Staff |
|------------|:-------------:|:---------------:|:--------------:|:-------:|:-----------:|:------------:|
| **Content** |
| Create Listings | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Edit Listings | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Publish Listings | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Delete Listings | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Bookings** |
| View Bookings | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ |
| Manage Bookings | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ |
| Process Refunds | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **Finance** |
| View Revenue | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| Manage Payouts | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |
| **Team** |
| Invite Members | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Assign Roles | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Remove Members | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

### 6.3 Permission Hook Implementation

```typescript
// src/hooks/usePermissions.ts
export const usePermissions = () => {
  const { user } = useAuth();
  
  const hasPermission = async (permission: string): Promise<boolean> => {
    const { data } = await supabase
      .rpc('has_permission', { _user_id: user?.id, _permission_name: permission });
    return data ?? false;
  };
  
  const hasOrgPermission = async (orgId: string, permission: string): Promise<boolean> => {
    const { data } = await supabase
      .rpc('has_org_permission', { 
        _user_id: user?.id, 
        _org_id: orgId, 
        _permission_name: permission 
      });
    return data ?? false;
  };
  
  return { hasPermission, hasOrgPermission };
};
```

---

## 7. Frontend Architecture

### 7.1 Directory Structure

```
src/
├── assets/                 # Static images and media
│   ├── hero-*.jpg         # Hero section images
│   ├── retreat-*.jpg      # Retreat images
│   └── logo.png           # Brand assets
│
├── components/            # Reusable UI components
│   ├── auth/              # Authentication components
│   │   ├── AuthModal.tsx
│   │   └── ProtectedRoute.tsx
│   │
│   ├── intake/            # Guest intake wizard
│   │   ├── IntakeWizard.tsx
│   │   └── steps/
│   │
│   ├── layout/            # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   │
│   ├── onboarding/        # Partner onboarding
│   │   └── steps/
│   │
│   ├── partner/           # Partner dashboard components
│   │   ├── DashboardHeader.tsx
│   │   ├── DashboardStats.tsx
│   │   ├── RevenueChart.tsx
│   │   └── ...
│   │
│   ├── permissions/       # RBAC components
│   │   ├── PermissionGate.tsx
│   │   ├── RoleSelector.tsx
│   │   └── TeamMemberManager.tsx
│   │
│   └── ui/                # Shadcn UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       └── ... (50+ components)
│
├── contexts/              # React Context providers
│   └── AuthContext.tsx
│
├── data/                  # Static data and constants
│   ├── categories.ts
│   ├── countriesData.ts
│   └── locations.ts
│
├── hooks/                 # Custom React hooks
│   ├── useAuth.ts
│   ├── useBookings.ts
│   ├── useDashboardData.ts
│   ├── usePermissions.ts
│   ├── useRetreats.ts
│   └── ... (20+ hooks)
│
├── integrations/          # External service integrations
│   └── supabase/
│       ├── client.ts
│       └── types.ts
│
├── lib/                   # Utility functions
│   └── utils.ts
│
├── pages/                 # Page components
│   ├── Homepage.tsx
│   ├── Search.tsx
│   ├── RetreatDetail.tsx
│   ├── Auth.tsx
│   ├── partner/           # Partner pages
│   │   ├── PartnerDashboard.tsx
│   │   ├── ManageRetreats.tsx
│   │   └── dashboards/    # Role-specific dashboards
│   └── admin/             # Admin pages
│
├── types/                 # TypeScript type definitions
│   ├── permissions.ts
│   └── retreatOnboarding.ts
│
├── App.tsx               # Root component with routing
├── App.css               # Global styles
├── index.css             # Tailwind imports & CSS variables
└── main.tsx              # Application entry point
```

### 7.2 Component Architecture Patterns

```typescript
// Atomic Design Pattern Implementation
// =====================================

// ATOMS - Basic building blocks
// src/components/ui/button.tsx
export const Button = ({ variant, size, children, ...props }) => (
  <button className={buttonVariants({ variant, size })} {...props}>
    {children}
  </button>
);

// MOLECULES - Combinations of atoms
// src/components/SearchFilters.tsx
export const SearchFilters = () => (
  <div className="filters">
    <Select options={locations} />
    <DatePicker />
    <Button>Search</Button>
  </div>
);

// ORGANISMS - Complex UI sections
// src/components/partner/DashboardStats.tsx
export const DashboardStats = ({ data }) => (
  <div className="stats-grid">
    <StatCard title="Revenue" value={data.revenue} />
    <StatCard title="Bookings" value={data.bookings} />
    <StatCard title="Views" value={data.views} />
  </div>
);

// TEMPLATES - Page layouts
// src/components/layout/DashboardLayout.tsx
export const DashboardLayout = ({ children }) => (
  <div className="dashboard">
    <Sidebar />
    <main>{children}</main>
  </div>
);

// PAGES - Complete pages
// src/pages/PartnerDashboard.tsx
export const PartnerDashboard = () => (
  <DashboardLayout>
    <DashboardHeader />
    <DashboardStats />
    <RecentBookings />
  </DashboardLayout>
);
```

---

## 8. Page Structure

### 8.1 Complete Route Map

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           ROUTE STRUCTURE                                │
└─────────────────────────────────────────────────────────────────────────┘

PUBLIC ROUTES
─────────────
/                          → Redirects to /wellness
/wellness                  → Homepage (main landing page)
/auth                      → Authentication page
/search                    → Retreat search & discovery
/retreat/:id               → Retreat detail page
/categories                → Browse by category
/about                     → About GoiRetreat
/contact                   → Contact page
/help                      → Help center
/terms                     → Terms of service
/blog                      → Blog articles
/blog/:id                  → Blog article detail

CATEGORY ROUTES
───────────────
/yoga                      → Yoga retreats
/spa                       → Spa & relaxation
/detox                     → Detox programs
/ayurveda                  → Ayurveda wellness
/thermal                   → Thermal springs
/nature                    → Nature retreats
/medical                   → Medical wellness
/mindfulness               → Mindfulness retreats
/luxury                    → Luxury retreats
/womens-health             → Women's health
/yoga-studio               → Yoga studio
/mountain-escapes          → Mountain escapes

GUEST AUTHENTICATED ROUTES
──────────────────────────
/dashboard                 → Guest dashboard
/profile                   → User profile
/edit-profile              → Edit profile
/favorites                 → Wishlist/favorites
/bookings                  → My bookings

PARTNER ROUTES
──────────────
/partner-login             → Partner sign in
/partner/onboard           → Partner onboarding
/partner/reset-password    → Password reset
/partner/dashboard         → Partner main dashboard
/partner/profile           → Manage profile
/partner/retreats          → Retreat management
/partner/teachers          → Instructor management
/partner/team              → Team management
/partner/bookings          → Booking management
/partner/revenue           → Revenue analytics
/partner/reviews           → Review management
/partner/analytics         → Analytics dashboard
/partner/messages          → Messages
/partner/settings          → Settings
/partner/live-events       → Live events

ROLE-BASED DASHBOARDS
─────────────────────
/partner/dashboard/owner   → Account owner dashboard
/partner/dashboard/manager → Retreat manager dashboard
/partner/dashboard/content → Content editor dashboard
/partner/dashboard/finance → Finance manager dashboard
/partner/dashboard/facilitator → Facilitator dashboard
/partner/dashboard/staff   → Onsite staff dashboard

ADMIN ROUTES
────────────
/admin                     → Admin dashboard
/admin/users               → User management
/admin/organizations       → Organization management
/admin/roles               → Role management
/admin/retreats            → Retreat oversight
/admin/analytics           → Platform analytics
/admin/settings            → Admin settings
```

### 8.2 Page Component Structure

```typescript
// Standard Page Component Structure
// =================================

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const ExamplePage = () => {
  // 1. Hooks
  const { user } = useAuth();
  const { data, isLoading } = useQuery({...});
  
  // 2. Local State
  const [filters, setFilters] = useState({});
  
  // 3. Effects
  useEffect(() => {
    // Side effects
  }, []);
  
  // 4. Handlers
  const handleAction = () => {...};
  
  // 5. Conditional Rendering
  if (isLoading) return <LoadingState />;
  
  // 6. Main Render
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Page Content */}
      </main>
      <Footer />
    </div>
  );
};

export default ExamplePage;
```

---

## 9. Component Library

### 9.1 Design System Tokens

```css
/* src/index.css - Design Tokens */

:root {
  /* Colors - HSL Format */
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  --popover: 0 0% 100%;
  --popover-foreground: 222.2 84% 4.9%;
  --primary: 187 72% 43%;           /* Teal brand color */
  --primary-foreground: 210 40% 98%;
  --secondary: 210 40% 96.1%;
  --secondary-foreground: 222.2 47.4% 11.2%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 215.4 16.3% 46.9%;
  --accent: 210 40% 96.1%;
  --accent-foreground: 222.2 47.4% 11.2%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 187 72% 43%;

  /* Typography */
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-display: 'Playfair Display', serif;

  /* Spacing Scale */
  --radius: 0.5rem;
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... dark mode overrides */
}
```

### 9.2 Core UI Components

| Component | Purpose | Variants |
|-----------|---------|----------|
| `Button` | Actions | default, outline, ghost, destructive, link |
| `Card` | Content containers | default, interactive, gradient |
| `Dialog` | Modal windows | default, alert, form |
| `Input` | Text input | default, search, with-icon |
| `Select` | Dropdowns | default, searchable, multi |
| `Tabs` | Content organization | default, pills, underline |
| `Badge` | Status indicators | default, outline, destructive |
| `Avatar` | User images | sizes: sm, md, lg |
| `Toast` | Notifications | success, error, warning, info |
| `Progress` | Loading states | default, animated |

### 9.3 Animation System

```typescript
// Framer Motion Variants
// src/lib/animations.ts

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const scaleOnHover = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 }
};

// Usage
<motion.div
  variants={fadeInUp}
  initial="initial"
  animate="animate"
  exit="exit"
>
  Content
</motion.div>
```

---

## 10. State Management

### 10.1 State Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        STATE MANAGEMENT                                  │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  Server State   │     │  Client State   │     │  URL State      │
│  (TanStack      │     │  (React         │     │  (React Router) │
│   Query)        │     │   useState)     │     │                 │
├─────────────────┤     ├─────────────────┤     ├─────────────────┤
│ • Retreats      │     │ • UI toggles    │     │ • Route params  │
│ • Bookings      │     │ • Form data     │     │ • Query params  │
│ • User data     │     │ • Modal state   │     │ • Search filters│
│ • Reviews       │     │ • Local prefs   │     │ • Pagination    │
└─────────────────┘     └─────────────────┘     └─────────────────┘
         │                       │                       │
         └───────────────────────┴───────────────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │   React Context         │
                    │   (Global State)        │
                    ├─────────────────────────┤
                    │ • Auth state            │
                    │ • Theme preferences     │
                    │ • User session          │
                    └─────────────────────────┘
```

### 10.2 TanStack Query Configuration

```typescript
// src/main.tsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,      // 5 minutes
      gcTime: 10 * 60 * 1000,        // 10 minutes (formerly cacheTime)
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});
```

### 10.3 Custom Hooks Pattern

```typescript
// Example: useRetreats hook
// src/hooks/useRetreats.ts

export const useRetreats = (filters?: RetreatFilters) => {
  return useQuery({
    queryKey: ['retreats', filters],
    queryFn: async () => {
      let query = supabase
        .from('retreats')
        .select('*')
        .eq('status', 'published');
      
      if (filters?.category) {
        query = query.eq('category', filters.category);
      }
      if (filters?.location) {
        query = query.ilike('location_country', `%${filters.location}%`);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
};

// Usage in component
const { data: retreats, isLoading, error } = useRetreats({ category: 'yoga' });
```

---

## 11. API Integration

### 11.1 Supabase Client Setup

```typescript
// src/integrations/supabase/client.ts
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://zrgpjylzfqipfsgqczaz.supabase.co";
const SUPABASE_KEY = "eyJhbGci..."; // Anon key

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});
```

### 11.2 Data Fetching Patterns

```typescript
// CRUD Operations

// CREATE
const createRetreat = async (retreat: RetreatInsert) => {
  const { data, error } = await supabase
    .from('retreats')
    .insert(retreat)
    .select()
    .single();
  return { data, error };
};

// READ (with relations)
const getRetreatWithRooms = async (id: string) => {
  const { data, error } = await supabase
    .from('retreats')
    .select(`
      *,
      retreat_rooms (*),
      retreat_sessions (*),
      instructors (*)
    `)
    .eq('id', id)
    .single();
  return { data, error };
};

// UPDATE
const updateRetreat = async (id: string, updates: RetreatUpdate) => {
  const { data, error } = await supabase
    .from('retreats')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  return { data, error };
};

// DELETE
const deleteRetreat = async (id: string) => {
  const { error } = await supabase
    .from('retreats')
    .delete()
    .eq('id', id);
  return { error };
};
```

### 11.3 Real-time Subscriptions

```typescript
// Real-time booking updates
useEffect(() => {
  const subscription = supabase
    .channel('bookings-channel')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'bookings',
        filter: `retreat_id=eq.${retreatId}`
      },
      (payload) => {
        // Handle real-time update
        queryClient.invalidateQueries(['bookings', retreatId]);
      }
    )
    .subscribe();

  return () => {
    subscription.unsubscribe();
  };
}, [retreatId]);
```

---

## 12. User Flows

### 12.1 Guest Booking Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        GUEST BOOKING FLOW                                │
└─────────────────────────────────────────────────────────────────────────┘

┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  Search  │───▶│  Browse  │───▶│  Detail  │───▶│ Checkout │───▶│ Confirm  │
│  Page    │    │  Results │    │  Page    │    │  Page    │    │  Page    │
└──────────┘    └──────────┘    └──────────┘    └──────────┘    └──────────┘
     │               │               │               │               │
     │               │               │               │               │
     ▼               ▼               ▼               ▼               ▼
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ Enter    │    │ Apply    │    │ Select   │    │ Enter    │    │ Booking  │
│ Filters  │    │ Filters  │    │ Dates    │    │ Payment  │    │ Saved    │
│          │    │ Sort     │    │ Room     │    │ Info     │    │          │
└──────────┘    └──────────┘    └──────────┘    └──────────┘    └──────────┘
                                     │               │
                                     │               │
                              ┌──────▼──────┐  ┌─────▼──────┐
                              │ Add to      │  │ Stripe     │
                              │ Wishlist    │  │ Payment    │
                              └─────────────┘  └────────────┘
```

### 12.2 Partner Onboarding Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    PARTNER ONBOARDING FLOW                               │
└─────────────────────────────────────────────────────────────────────────┘

Step 1                Step 2              Step 3              Step 4
┌──────────┐         ┌──────────┐        ┌──────────┐        ┌──────────┐
│ Account  │────────▶│ Personal │───────▶│ Business │───────▶│ Create   │
│ Type     │         │ Details  │        │ Info     │        │ Account  │
│          │         │          │        │          │        │          │
│ • Teacher│         │ • Name   │        │ • Retreat│        │ • Email  │
│ • Center │         │ • Email  │        │   Name   │        │ • Password│
│          │         │ • Phone  │        │ • Country│        │ • Terms  │
└──────────┘         └──────────┘        │ • Focus  │        └──────────┘
                                         └──────────┘              │
                                                                   │
                                                                   ▼
                     ┌─────────────────────────────────────────────────────┐
                     │                 EMAIL VERIFICATION                  │
                     │                                                     │
                     │  ┌─────────────┐    ┌─────────────┐                │
                     │  │ Verification│───▶│ Email       │                │
                     │  │ Email Sent  │    │ Confirmed   │                │
                     │  └─────────────┘    └─────────────┘                │
                     └─────────────────────────────────────────────────────┘
                                                                   │
                                                                   ▼
                     ┌─────────────────────────────────────────────────────┐
                     │              PARTNER DASHBOARD ACCESS               │
                     │                                                     │
                     │  • Manage Profile       • Manage Retreats          │
                     │  • Manage Teachers      • View Bookings            │
                     │  • Revenue Analytics    • Team Management          │
                     └─────────────────────────────────────────────────────┘
```

### 12.3 AI Intake Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         AI INTAKE WIZARD                                 │
└─────────────────────────────────────────────────────────────────────────┘

┌────────────┐   ┌────────────┐   ┌────────────┐   ┌────────────┐
│ Goals &    │──▶│ Preferences│──▶│ Health &   │──▶│ Budget &   │
│ Intent     │   │            │   │ Comfort    │   │ Timing     │
├────────────┤   ├────────────┤   ├────────────┤   ├────────────┤
│• Primary   │   │• Location  │   │• Physical  │   │• Budget    │
│  reasons   │   │  types     │   │  comfort   │   │  range     │
│• Stress    │   │• Retreat   │   │• Mental    │   │• Duration  │
│  level     │   │  styles    │   │  comfort   │   │• Preferred │
│• Free text │   │• Group     │   │• Mobility  │   │  dates     │
│  intent    │   │  preference│   │  level     │   │            │
└────────────┘   └────────────┘   └────────────┘   └────────────┘
                                                         │
                                                         ▼
                                    ┌────────────────────────────────┐
                                    │     AI ANALYSIS (Edge Fn)      │
                                    │                                │
                                    │  • Wellness score calculation  │
                                    │  • Retreat type matching       │
                                    │  • Personalized recommendations│
                                    └────────────────────────────────┘
                                                         │
                                                         ▼
                                    ┌────────────────────────────────┐
                                    │      RESULTS DISPLAY           │
                                    │                                │
                                    │  • Matched retreats            │
                                    │  • Wellness insights           │
                                    │  • Recommended actions         │
                                    └────────────────────────────────┘
```

---

## 13. Partner Dashboard

### 13.1 Dashboard Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      PARTNER DASHBOARD LAYOUT                            │
└─────────────────────────────────────────────────────────────────────────┘

┌────────────────┬────────────────────────────────────────────────────────┐
│                │                                                        │
│    SIDEBAR     │                    MAIN CONTENT                        │
│                │                                                        │
│  ┌──────────┐  │  ┌─────────────────────────────────────────────────┐  │
│  │Dashboard │  │  │                 HEADER                          │  │
│  ├──────────┤  │  │  Logo | Search | Notifications | Profile       │  │
│  │Retreats  │  │  └─────────────────────────────────────────────────┘  │
│  ├──────────┤  │                                                        │
│  │Bookings  │  │  ┌─────────────────────────────────────────────────┐  │
│  ├──────────┤  │  │              STATS CARDS                        │  │
│  │Revenue   │  │  │  [Revenue] [Bookings] [Views] [Conversion]     │  │
│  ├──────────┤  │  └─────────────────────────────────────────────────┘  │
│  │Teachers  │  │                                                        │
│  ├──────────┤  │  ┌─────────────────────┬───────────────────────────┐  │
│  │Team      │  │  │   REVENUE CHART     │    QUICK ACTIONS          │  │
│  ├──────────┤  │  │                     │                           │  │
│  │Analytics │  │  │   [Chart]           │   • Add Retreat           │  │
│  ├──────────┤  │  │                     │   • View Bookings         │  │
│  │Messages  │  │  │                     │   • Send Message          │  │
│  ├──────────┤  │  └─────────────────────┴───────────────────────────┘  │
│  │Reviews   │  │                                                        │
│  ├──────────┤  │  ┌─────────────────────┬───────────────────────────┐  │
│  │Settings  │  │  │  RECENT BOOKINGS    │   UPCOMING EVENTS         │  │
│  └──────────┘  │  │                     │                           │  │
│                │  │  [Table]            │   [Event Cards]           │  │
│                │  │                     │                           │  │
│                │  └─────────────────────┴───────────────────────────┘  │
│                │                                                        │
└────────────────┴────────────────────────────────────────────────────────┘
```

### 13.2 Dashboard Components

| Component | Purpose | Data Source |
|-----------|---------|-------------|
| `DashboardStats` | Key metrics display | useDashboardData |
| `RevenueChart` | Revenue visualization | bookings aggregate |
| `RecentBookings` | Latest booking list | bookings table |
| `UpcomingEvents` | Event calendar | retreat_sessions |
| `QuickActions` | Common action buttons | Static |
| `ActivityFeed` | Recent activity log | Multiple tables |
| `WelcomeBanner` | Tips & announcements | Static/CMS |
| `PerformanceMetrics` | KPI tracking | Analytics |

### 13.3 Retreat Management (14 Sections)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                   RETREAT ONBOARDING SECTIONS                            │
└─────────────────────────────────────────────────────────────────────────┘

Section 1: BASICS
├── Retreat title
├── Tagline
├── Category (multi-select)
├── Duration (days/nights)
├── Group size (min/max)
└── Languages

Section 2: BADGES & TAGS
├── Trust badges
├── Wellness focus tags
└── Style tags

Section 3: ABOUT
├── Description (3+ sentences)
├── Philosophy
└── Learning outcomes

Section 4: PROGRAM & SCHEDULE
├── Modalities
├── Daily schedule cards
└── Session details

Section 5: TEAM & FACILITATORS
├── Instructor profiles
├── Credentials
├── Specialties
└── Photos

Section 6: ACCOMMODATION
├── Property type
├── Environment
├── Amenities
└── House rules

Section 7: ROOMS & PRICING
├── Room cards
├── Bed types
├── Pricing options
└── Inventory

Section 8: FOOD & NUTRITION
├── Meal types
├── Dietary options
├── Chef details
└── Sample menu

Section 9: LOCATION & TRAVEL
├── Venue details
├── Airport info
├── Transfer options
└── Local transport

Section 10: POLICIES
├── Cancellation policy
├── Deposit requirements
├── Legal disclaimers
└── Health requirements

Section 11: ADD-ONS
├── Extra services
├── Pricing
└── Pre-booking options

Section 12: TRUST & SUSTAINABILITY
├── Certifications
├── Years active
├── Carbon neutral status
└── Sustainability practices

Section 13: MEDIA
├── Hero image
├── Gallery photos
├── Video URL
└── Virtual tour

Section 14: REVIEW & PUBLISH
├── Preview
├── Validation status
└── Publish controls
```

---

## 14. Guest Dashboard

### 14.1 Dashboard Features

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        GUEST DASHBOARD                                   │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                           HEADER                                         │
│  Welcome, [Name] | Notifications (3) | Settings | Sign Out              │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                        COUNTDOWN WIDGET                                  │
│  Your next retreat starts in: 14 days 5 hours                           │
│  [Bali Yoga Retreat - March 15-22, 2025]                               │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│  QUICK ACTIONS                                                           │
│  [Find Retreat] [My Bookings] [Favorites] [Get Help]                    │
└─────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────┐
│                          TABS                                           │
├─────────┬───────────┬──────────┬─────────┬──────────┬─────────────────┤
│Overview │My Retreats│ Progress │ For You │ Support  │                 │
└─────────┴───────────┴──────────┴─────────┴──────────┴─────────────────┘

OVERVIEW TAB:
├── Upcoming bookings
├── Recent activity
├── Wellness score
└── Daily tip

MY RETREATS TAB:
├── Upcoming bookings
├── Past retreats
└── Booking details

PROGRESS TAB:
├── Wellness goals
├── Streaks
└── Achievements

FOR YOU TAB:
├── Personalized recommendations
├── Based on preferences
└── Trending retreats

SUPPORT TAB:
├── 24/7 concierge
├── FAQ
└── Contact form
```

### 14.2 Guest Hooks

```typescript
// Key hooks for guest dashboard
useBookings()           // Fetch user bookings
useWishlist()           // Manage favorites
useProfile()            // User profile data
useReviews()            // User's reviews
useGuestIntake()        // AI intake data
```

---

## 15. Search & Discovery

### 15.1 Search Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      SEARCH SYSTEM                                       │
└─────────────────────────────────────────────────────────────────────────┘

USER INPUT
    │
    ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                        SEARCH FILTERS                                     │
│                                                                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
│  │   Where     │  │    What     │  │   When      │  │  Duration   │     │
│  │  (Location) │  │  (Category) │  │  (Dates)    │  │  (Nights)   │     │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘     │
│                                                                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
│  │   Budget    │  │   Rating    │  │  Amenities  │  │   Sort By   │     │
│  │  (Range)    │  │  (Stars)    │  │  (Multi)    │  │  (Option)   │     │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘     │
└──────────────────────────────────────────────────────────────────────────┘
    │
    ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                       QUERY BUILDER                                       │
│                                                                           │
│  supabase                                                                 │
│    .from('retreats')                                                      │
│    .select('*, retreat_sessions(*), retreat_rooms(*)')                   │
│    .eq('status', 'published')                                            │
│    .ilike('location_country', '%${location}%')                           │
│    .contains('categories', [category])                                   │
│    .gte('price_min', minPrice)                                           │
│    .lte('price_max', maxPrice)                                           │
│    .order(sortBy, { ascending })                                         │
└──────────────────────────────────────────────────────────────────────────┘
    │
    ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                       RESULTS DISPLAY                                     │
│                                                                           │
│  ┌─────────────────────────────────────────────────────────────────────┐ │
│  │  Grid View / List View / Map View                                   │ │
│  └─────────────────────────────────────────────────────────────────────┘ │
│                                                                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                      │
│  │ Retreat     │  │ Retreat     │  │ Retreat     │                      │
│  │ Card        │  │ Card        │  │ Card        │  ...                 │
│  │             │  │             │  │             │                      │
│  │ [Image]     │  │ [Image]     │  │ [Image]     │                      │
│  │ Title       │  │ Title       │  │ Title       │                      │
│  │ Location    │  │ Location    │  │ Location    │                      │
│  │ Price       │  │ Price       │  │ Price       │                      │
│  │ Rating      │  │ Rating      │  │ Rating      │                      │
│  └─────────────┘  └─────────────┘  └─────────────┘                      │
└──────────────────────────────────────────────────────────────────────────┘
```

### 15.2 Search Hook

```typescript
// src/hooks/useSearchRetreats.ts
export const useSearchRetreats = (filters: SearchFilters) => {
  return useQuery({
    queryKey: ['search-retreats', filters],
    queryFn: async () => {
      let query = supabase
        .from('retreats')
        .select(`
          *,
          retreat_sessions (
            id, start_date, end_date, price, available_spots
          ),
          retreat_rooms (
            id, room_name, base_price
          )
        `)
        .eq('status', 'published');

      // Apply filters dynamically
      if (filters.location) {
        query = query.or(`location_city.ilike.%${filters.location}%,location_country.ilike.%${filters.location}%`);
      }
      
      if (filters.category) {
        query = query.contains('categories', [filters.category]);
      }
      
      if (filters.priceMin) {
        query = query.gte('price_min', filters.priceMin);
      }
      
      if (filters.priceMax) {
        query = query.lte('price_max', filters.priceMax);
      }
      
      if (filters.rating) {
        query = query.gte('rating', filters.rating);
      }

      // Sorting
      switch (filters.sortBy) {
        case 'price_low':
          query = query.order('price_min', { ascending: true });
          break;
        case 'price_high':
          query = query.order('price_min', { ascending: false });
          break;
        case 'rating':
          query = query.order('rating', { ascending: false });
          break;
        default:
          query = query.order('created_at', { ascending: false });
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
};
```

---

## 16. Booking System

### 16.1 Booking Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        BOOKING SYSTEM                                    │
└─────────────────────────────────────────────────────────────────────────┘

                    ┌─────────────────────┐
                    │    RETREAT PAGE     │
                    │                     │
                    │  • View Details     │
                    │  • Check Dates      │
                    │  • Select Session   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   SESSION SELECT    │
                    │                     │
                    │  • Available dates  │
                    │  • Spots remaining  │
                    │  • Price per person │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    ROOM SELECT      │
                    │                     │
                    │  • Room types       │
                    │  • Occupancy        │
                    │  • Price difference │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   GUEST DETAILS     │
                    │                     │
                    │  • Name             │
                    │  • Email            │
                    │  • Phone            │
                    │  • Special requests │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │  PAYMENT OPTIONS    │
                    │                     │
                    │  • Full payment     │
                    │  • Deposit only     │
                    │  • Payment plan     │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   STRIPE CHECKOUT   │
                    │                     │
                    │  • Card details     │
                    │  • Process payment  │
                    │  • 3D Secure        │
                    └──────────┬──────────┘
                               │
                    ┌──────────┴──────────┐
                    │                     │
             ┌──────▼──────┐       ┌──────▼──────┐
             │   SUCCESS   │       │   FAILED    │
             │             │       │             │
             │• Booking    │       │• Error msg  │
             │  created    │       │• Retry      │
             │• Email sent │       │  option     │
             │• Redirect   │       │             │
             └─────────────┘       └─────────────┘
```

### 16.2 Booking Data Model

```typescript
interface Booking {
  id: string;
  user_id: string;
  retreat_id: string;
  session_id: string;
  room_id?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  num_guests: number;
  total_amount: number;
  currency: string;
  special_requests?: string;
  created_at: string;
  updated_at: string;
}

interface BookingPayment {
  id: string;
  booking_id: string;
  amount: number;
  currency: string;
  payment_method: string;
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  transaction_id?: string;
  payment_date?: string;
}
```

---

## 17. Payment Integration

### 17.1 Payment Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      PAYMENT SYSTEM                                      │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                         CLIENT SIDE                                      │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────────┐│
│  │                    Stripe Elements                                   ││
│  │                                                                      ││
│  │   ┌───────────────────┐  ┌───────────────────┐                     ││
│  │   │  Card Element     │  │  Payment Button   │                     ││
│  │   │  (PCI Compliant)  │  │                   │                     ││
│  │   └───────────────────┘  └───────────────────┘                     ││
│  └─────────────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         EDGE FUNCTION                                    │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────────┐│
│  │  supabase/functions/create-payment-intent                           ││
│  │                                                                      ││
│  │  • Validate booking data                                            ││
│  │  • Calculate total amount                                           ││
│  │  • Create Stripe PaymentIntent                                      ││
│  │  • Return client_secret                                             ││
│  └─────────────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           STRIPE API                                     │
│                                                                          │
│  • Payment processing                                                    │
│  • 3D Secure authentication                                             │
│  • Webhook notifications                                                │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                       WEBHOOK HANDLER                                    │
│                                                                          │
│  supabase/functions/stripe-webhook                                       │
│                                                                          │
│  • payment_intent.succeeded → Update booking status                     │
│  • payment_intent.failed → Handle failure                               │
│  • charge.refunded → Process refund                                     │
└─────────────────────────────────────────────────────────────────────────┘
```

### 17.2 Payment Options

| Option | Description | Use Case |
|--------|-------------|----------|
| Full Payment | Pay entire amount upfront | Standard booking |
| Deposit | Pay 30-50% now, rest later | Premium retreats |
| Payment Plan | Split into installments | High-value bookings |

---

## 18. File Storage

### 18.1 Storage Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      STORAGE BUCKETS                                     │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│  retreat-images (Public)                                                 │
│  ├── retreats/                                                          │
│  │   ├── {retreat_id}/                                                  │
│  │   │   ├── hero.jpg                                                   │
│  │   │   ├── gallery/                                                   │
│  │   │   │   ├── 1.jpg                                                  │
│  │   │   │   ├── 2.jpg                                                  │
│  │   │   │   └── ...                                                    │
│  │   │   ├── rooms/                                                     │
│  │   │   └── food/                                                      │
│  │   └── ...                                                            │
│  │                                                                       │
│  ├── instructors/                                                       │
│  │   └── {instructor_id}/                                               │
│  │       └── profile.jpg                                                │
│  │                                                                       │
│  └── organizations/                                                      │
│      └── {org_id}/                                                      │
│          └── logo.png                                                   │
└─────────────────────────────────────────────────────────────────────────┘
```

### 18.2 Image Upload Hook

```typescript
// src/hooks/useImageUpload.ts
export const useImageUpload = () => {
  const uploadImage = async (
    file: File,
    bucket: string,
    path: string
  ): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `${path}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  return { uploadImage };
};
```

---

## 19. Edge Functions

### 19.1 Function Overview

| Function | Purpose | Trigger |
|----------|---------|---------|
| `analyze-intake` | AI wellness analysis | HTTP POST |
| `validate-email` | Email verification | HTTP POST |
| `wellness-chat` | AI chat assistant | HTTP POST |

### 19.2 Edge Function Pattern

```typescript
// supabase/functions/example/index.ts
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { data } = await req.json();
    
    // Initialize Supabase client with service role
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Process request
    const result = await processData(data);

    return new Response(
      JSON.stringify({ success: true, data: result }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
```

---

## 20. Security Considerations

### 20.1 Security Layers

```
┌─────────────────────────────────────────────────────────────────────────┐
│                       SECURITY ARCHITECTURE                              │
└─────────────────────────────────────────────────────────────────────────┘

Layer 1: AUTHENTICATION
├── Supabase Auth
├── JWT tokens
├── Session management
└── OAuth providers

Layer 2: AUTHORIZATION
├── Row Level Security (RLS)
├── Role-based access control
├── Permission functions
└── Policy enforcement

Layer 3: DATA PROTECTION
├── HTTPS everywhere
├── Input validation (Zod)
├── SQL injection prevention
└── XSS protection

Layer 4: API SECURITY
├── Rate limiting
├── CORS policies
├── API key protection
└── Request validation

Layer 5: COMPLIANCE
├── GDPR compliance
├── Data encryption
├── Audit logging
└── Privacy controls
```

### 20.2 RLS Policy Examples

```sql
-- Users can only view their own profile
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

-- Partners can only manage their own organization's retreats
CREATE POLICY "Partners can manage own retreats"
ON retreats FOR ALL
USING (
  organization_id IN (
    SELECT id FROM organizations WHERE owner_id = auth.uid()
  )
  OR
  has_org_permission(auth.uid(), organization_id, 'manage_retreats')
);

-- Public can view published retreats
CREATE POLICY "Public can view published retreats"
ON retreats FOR SELECT
USING (status = 'published');
```

### 20.3 Input Validation

```typescript
// Zod schemas for validation
import { z } from 'zod';

export const bookingSchema = z.object({
  retreatId: z.string().uuid(),
  sessionId: z.string().uuid(),
  numGuests: z.number().min(1).max(10),
  specialRequests: z.string().max(1000).optional(),
  guestDetails: z.object({
    name: z.string().min(2).max(100),
    email: z.string().email(),
    phone: z.string().regex(/^\+?[1-9]\d{1,14}$/),
  }),
});

export const retreatSchema = z.object({
  title: z.string().min(5).max(200),
  description: z.string().min(100).max(5000),
  priceMin: z.number().positive(),
  priceMax: z.number().positive(),
  // ... more fields
});
```

---

## 21. Performance Optimization

### 21.1 Optimization Strategies

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    PERFORMANCE OPTIMIZATIONS                             │
└─────────────────────────────────────────────────────────────────────────┘

CODE SPLITTING
├── React.lazy() for route components
├── Dynamic imports for heavy components
└── Vendor bundle separation

IMAGE OPTIMIZATION
├── Responsive images (srcset)
├── Lazy loading (loading="lazy")
├── WebP format with fallbacks
└── CDN delivery

DATA FETCHING
├── TanStack Query caching
├── Stale-while-revalidate
├── Optimistic updates
└── Pagination & infinite scroll

RENDERING
├── React.memo for expensive components
├── useMemo/useCallback hooks
├── Virtual lists for long lists
└── Debounced search inputs

NETWORK
├── HTTP/2 multiplexing
├── Gzip compression
├── CDN edge caching
└── Service worker caching
```

### 21.2 Query Optimization

```typescript
// Optimized query with selective fields
const getRetreatsOptimized = async () => {
  const { data } = await supabase
    .from('retreats')
    .select(`
      id,
      title,
      hero_image,
      price_min,
      rating,
      location_city,
      location_country
    `)  // Only fetch needed fields
    .eq('status', 'published')
    .limit(20)
    .order('rating', { ascending: false });
  
  return data;
};
```

---

## 22. SEO Strategy

### 22.1 SEO Implementation

```typescript
// Meta tags implementation pattern
const RetreatDetailPage = ({ retreat }) => {
  return (
    <>
      <Helmet>
        <title>{retreat.title} | GoiRetreat</title>
        <meta name="description" content={retreat.description.slice(0, 160)} />
        <meta property="og:title" content={retreat.title} />
        <meta property="og:description" content={retreat.description.slice(0, 160)} />
        <meta property="og:image" content={retreat.hero_image} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`https://goiretreat.com/retreat/${retreat.id}`} />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristAttraction",
            "name": retreat.title,
            "description": retreat.description,
            "image": retreat.hero_image,
            "address": {
              "@type": "PostalAddress",
              "addressLocality": retreat.location_city,
              "addressCountry": retreat.location_country
            },
            "priceRange": `$${retreat.price_min} - $${retreat.price_max}`
          })}
        </script>
      </Helmet>
      
      {/* Page content */}
    </>
  );
};
```

### 22.2 SEO Checklist

- [x] Semantic HTML structure
- [x] Meta titles (< 60 chars)
- [x] Meta descriptions (< 160 chars)
- [x] Single H1 per page
- [x] Descriptive alt text for images
- [x] Canonical URLs
- [x] Structured data (JSON-LD)
- [x] Mobile-friendly design
- [x] Fast loading times
- [x] Clean URL structure

---

## 23. Analytics & Tracking

### 23.1 Event Tracking

```typescript
// Analytics events to track
const analyticsEvents = {
  // Page views
  PAGE_VIEW: 'page_view',
  
  // Search events
  SEARCH_PERFORMED: 'search_performed',
  FILTER_APPLIED: 'filter_applied',
  
  // Engagement events
  RETREAT_VIEWED: 'retreat_viewed',
  RETREAT_FAVORITED: 'retreat_favorited',
  REVIEW_READ: 'review_read',
  
  // Conversion events
  BOOKING_STARTED: 'booking_started',
  BOOKING_COMPLETED: 'booking_completed',
  PAYMENT_COMPLETED: 'payment_completed',
  
  // Partner events
  RETREAT_CREATED: 'retreat_created',
  RETREAT_PUBLISHED: 'retreat_published',
};
```

### 23.2 Dashboard Metrics

| Metric | Description | Calculation |
|--------|-------------|-------------|
| Conversion Rate | Bookings / Visitors | bookings / page_views |
| Average Order Value | Revenue / Bookings | total_revenue / total_bookings |
| Bounce Rate | Single page visits | single_page / all_visits |
| Time on Site | Average session duration | sum(session_time) / sessions |

---

## 24. Error Handling

### 24.1 Error Boundary Pattern

```typescript
// Error boundary for graceful degradation
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log to error tracking service
    console.error('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

### 24.2 API Error Handling

```typescript
// Consistent error handling pattern
const handleApiCall = async (apiFunction: () => Promise<any>) => {
  try {
    const result = await apiFunction();
    return { data: result, error: null };
  } catch (error) {
    // Log error
    console.error('API Error:', error);
    
    // Show user-friendly message
    toast.error(getErrorMessage(error));
    
    return { data: null, error };
  }
};

const getErrorMessage = (error: any): string => {
  if (error.message?.includes('JWT')) {
    return 'Session expired. Please log in again.';
  }
  if (error.message?.includes('network')) {
    return 'Network error. Please check your connection.';
  }
  return 'Something went wrong. Please try again.';
};
```

---

## 25. Testing Strategy

### 25.1 Testing Pyramid

```
                    ┌─────────┐
                    │   E2E   │  (Few - Critical paths)
                   ┌┴─────────┴┐
                   │Integration│  (Some - API, hooks)
                  ┌┴───────────┴┐
                  │    Unit     │  (Many - Components, utils)
                 └──────────────┘
```

### 25.2 Test Coverage Areas

| Area | Tool | Focus |
|------|------|-------|
| Unit Tests | Vitest | Utils, helpers |
| Component Tests | React Testing Library | UI components |
| Integration Tests | Vitest + MSW | Hooks, API calls |
| E2E Tests | Playwright | Critical user flows |

---

## 26. Deployment Architecture

### 26.1 Deployment Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      DEPLOYMENT PIPELINE                                 │
└─────────────────────────────────────────────────────────────────────────┘

┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  Code    │───▶│  Build   │───▶│  Test    │───▶│  Deploy  │
│  Push    │    │          │    │          │    │          │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
     │               │               │               │
     │               │               │               │
     ▼               ▼               ▼               ▼
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  GitHub  │    │  Vite    │    │  Vitest  │    │ Lovable  │
│  Repo    │    │  Bundle  │    │  Suite   │    │  Edge    │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
```

### 26.2 Environment Promotion

```
Development → Staging → Production
     │            │           │
     ▼            ▼           ▼
┌─────────┐  ┌─────────┐  ┌─────────┐
│ Preview │  │ Preview │  │  Live   │
│  URLs   │  │  URLs   │  │  Domain │
└─────────┘  └─────────┘  └─────────┘
```

---

## 27. Environment Configuration

### 27.1 Environment Variables

```env
# Supabase Configuration
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...

# External Services
STRIPE_SECRET_KEY=sk_xxx
STRIPE_PUBLISHABLE_KEY=pk_xxx
ZEROBOUNCE_API_KEY=xxx
RESEND_API_KEY=re_xxx
MAPBOX_ACCESS_TOKEN=pk.xxx

# Feature Flags
ENABLE_AI_CHAT=true
ENABLE_BETA_FEATURES=false
```

### 27.2 Secrets Management

| Secret | Location | Usage |
|--------|----------|-------|
| Supabase Keys | Auto-generated | API access |
| Stripe Keys | Secrets Manager | Payment processing |
| ZeroBounce API | Secrets Manager | Email validation |
| LOVABLE_API_KEY | Secrets Manager | AI features |

---

## 28. Third-Party Integrations

### 28.1 Integration Map

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    THIRD-PARTY INTEGRATIONS                              │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│    PAYMENTS     │     │   VALIDATION    │     │   MAPPING       │
│                 │     │                 │     │                 │
│  Stripe         │     │  ZeroBounce     │     │  Mapbox         │
│  • Payments     │     │  • Email        │     │  • Maps         │
│  • Subscriptions│     │    validation   │     │  • Geocoding    │
│  • Refunds      │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘

┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│      AI         │     │     EMAIL       │     │   ANALYTICS     │
│                 │     │                 │     │                 │
│  OpenAI/Claude  │     │  Resend         │     │  Supabase       │
│  • Chat         │     │  • Transactional│     │  Analytics      │
│  • Analysis     │     │  • Marketing    │     │  • Events       │
│  • Matching     │     │                 │     │  • Metrics      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### 28.2 Integration Patterns

```typescript
// Service wrapper pattern
class StripeService {
  private stripe: Stripe;
  
  constructor() {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  }
  
  async createPaymentIntent(amount: number, currency: string) {
    return this.stripe.paymentIntents.create({
      amount,
      currency,
    });
  }
  
  async processRefund(paymentIntentId: string, amount?: number) {
    return this.stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount,
    });
  }
}
```

---

## 29. Future Roadmap

### 29.1 Planned Features

| Phase | Features | Timeline |
|-------|----------|----------|
| Phase 1 | Mobile app (React Native) | Q2 2025 |
| Phase 2 | Advanced AI recommendations | Q2 2025 |
| Phase 3 | Multi-language support | Q3 2025 |
| Phase 4 | Marketplace expansion | Q3 2025 |
| Phase 5 | Corporate wellness portal | Q4 2025 |

### 29.2 Technical Improvements

- [ ] Server-side rendering (SSR)
- [ ] Progressive Web App (PWA)
- [ ] GraphQL API layer
- [ ] Microservices architecture
- [ ] Advanced caching strategies
- [ ] Real-time collaboration features

---

## 30. Appendix

### 30.1 Glossary

| Term | Definition |
|------|------------|
| RLS | Row Level Security - PostgreSQL feature for data access control |
| JWT | JSON Web Token - Authentication token format |
| Edge Function | Serverless function running at the edge |
| SPA | Single Page Application |
| CSR | Client-Side Rendering |

### 30.2 Quick Reference Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Database
supabase start       # Start local Supabase
supabase db push     # Push migrations
supabase db reset    # Reset database

# Edge Functions
supabase functions serve    # Local development
supabase functions deploy   # Deploy to production
```

### 30.3 Useful Links

- [Supabase Documentation](https://supabase.com/docs)
- [React Documentation](https://react.dev)
- [TanStack Query](https://tanstack.com/query)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion)
- [Shadcn UI](https://ui.shadcn.com)

---

## Document Information

| Property | Value |
|----------|-------|
| Version | 1.0.0 |
| Last Updated | December 2024 |
| Author | GoiRetreat Engineering |
| Status | Living Document |

---

*This documentation is maintained as part of the GoiRetreat platform codebase and should be updated as the system evolves.*
