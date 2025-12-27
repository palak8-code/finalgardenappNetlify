# Garden Care - Plant Care Tracker

A comprehensive plant care tracking application built with React, TypeScript, and Lovable Cloud (Supabase).

## 🌱 Features

- Track your plants and their care schedules
- Set reminders for watering, misting, fertilizing, pruning, and repotting
- Calendar view for upcoming activities
- Admin panel for managing plant types, activity types, and users
- Database viewer for raw table access
- PWA support for mobile installation

---

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components organized by domain
│   ├── admin/            # Admin panel components for management features
│   ├── auth/             # Authentication UI (Google OAuth + Email/Password)
│   ├── garden/           # Plant & activity management components
│   └── ui/               # Shadcn UI component library
├── hooks/                # Custom React hooks for state & data management
├── integrations/         # External service connections (Supabase)
├── lib/                  # Utility functions and static data
├── pages/                # Route-level page components
├── services/             # Business logic layer for API calls
└── types/                # TypeScript type definitions
```

---

## 🔗 Key Integration Files

### 🗄️ Database Connection
| File | Description |
|------|-------------|
| `src/integrations/supabase/client.ts` | **AUTO-GENERATED** - Supabase client instance for all DB operations |
| `src/integrations/supabase/types.ts` | **AUTO-GENERATED** - TypeScript types for database tables |
| `supabase/config.toml` | **AUTO-GENERATED** - Supabase project configuration |

### 🔐 Google Authentication
| File | Description |
|------|-------------|
| `src/components/auth/GoogleSignInButton.tsx` | Google OAuth button with loading state and error handling |
| `src/components/auth/EmailPasswordForm.tsx` | Email/password form with Zod validation for login/signup |
| `src/components/auth/AuthDivider.tsx` | Visual "or" separator between auth methods |
| `src/components/auth/index.ts` | Barrel exports for clean imports |
| `src/pages/Auth.tsx` | Main auth page combining Google + Email auth flows |
| `src/hooks/useAuth.tsx` | **CORE** - Auth context provider with session management, admin detection |

### 📋 Audit Logging
| File | Description |
|------|-------------|
| `src/components/admin/AdminAuditLogs.tsx` | Displays audit log entries with action badges and entity icons |
| `src/services/admin/auditLogService.ts` | Service for fetching audit logs from database |
| `src/hooks/useAdminData.ts` | Contains `useAuditLogs()` hook for fetching logs |

### ⏰ Scheduling Logic
| File | Description |
|------|-------------|
| `src/hooks/useGardenStore.ts` | **CORE** - Manages plant schedules, notifications, activity triggers |
| `src/lib/gardenData.ts` | Frequency options (daily to every 15 days), type definitions |
| `src/components/garden/CalendarView.tsx` | Monthly calendar showing scheduled activities |
| `src/components/garden/NotificationCard.tsx` | Displays due activity notifications with snooze/done actions |
| `src/components/garden/UpcomingActivityCard.tsx` | Shows next scheduled activities |
| `src/components/garden/AddActivityModal.tsx` | Modal for creating scheduled activities with frequency |

---

## 🏗️ Modular Architecture

### 1. Authentication Module

**Location:** `src/hooks/useAuth.tsx` + `src/components/auth/`

| File | Purpose |
|------|---------|
| `useAuth.tsx` | Context provider with `user`, `session`, `isAdmin`, `signIn`, `signUp`, `signOut` |
| `GoogleSignInButton.tsx` | Initiates Supabase OAuth flow for Google sign-in |
| `EmailPasswordForm.tsx` | Handles email/password with validation and error messages |
| `AuthDivider.tsx` | Simple visual divider component |

**Usage:**
```typescript
const { user, isAdmin, signIn, signUp, signOut } = useAuth();
```

### 2. Garden Module

**Location:** `src/hooks/useGardenStore.ts` + `src/components/garden/`

| File | Purpose |
|------|---------|
| `useGardenStore.ts` | Central state: plants, activities, notifications, CRUD operations |
| `PlantCard.tsx` | Displays individual plant with type icon and care info |
| `ActivityCard.tsx` | Shows scheduled activity with frequency and next due date |
| `CalendarView.tsx` | Monthly view of all scheduled activities |
| `AddPlantModal.tsx` | Form modal for creating new plants |
| `AddActivityModal.tsx` | Form modal for scheduling activities with frequency picker |
| `NotificationCard.tsx` | Alert card for due activities with snooze/done/dismiss |
| `UpcomingActivityCard.tsx` | Preview of next scheduled activities |
| `WelcomeBanner.tsx` | Welcome message for new users |
| `EmptyState.tsx` | Display when no plants or activities exist |

**Usage:**
```typescript
const { plants, activities, notifications, addPlant, markActivityDone } = useGardenStore();
```

### 3. Admin Module

**Location:** `src/services/admin/` + `src/components/admin/` + `src/hooks/useAdminData.ts`

| File | Purpose |
|------|---------|
| `AdminDashboard.tsx` | Stats cards showing user, plant, activity counts |
| `AdminUsers.tsx` | User list with toggle admin role and delete actions |
| `AdminPlantTypes.tsx` | CRUD interface for plant type reference data |
| `AdminActivityTypes.tsx` | CRUD interface for activity type reference data |
| `AdminDatabaseViewer.tsx` | Raw table viewer with pagination and filtering |
| `AdminAuditLogs.tsx` | Displays system audit trail |
| `useAdminData.ts` | TanStack Query hooks for all admin data fetching |
| `statsService.ts` | Fetches dashboard statistics counts |
| `userService.ts` | User CRUD: getAllUsers, toggleAdminRole, deleteUser |
| `plantTypeService.ts` | Plant type CRUD operations |
| `activityTypeService.ts` | Activity type CRUD operations |
| `auditLogService.ts` | Fetches audit log entries |

**Service Layer Pattern:**
```typescript
// Services handle direct Supabase calls
statsService.getDashboardStats()
userService.getAllUsers()
plantTypeService.create({ name, icon })
```

**Hook Layer Pattern:**
```typescript
// Hooks wrap services with TanStack Query
useAdminStats()
useAdminUsers()
useToggleAdminRole()
```

---

## 📂 Complete File Reference

### `/src/components/`

| Folder | Files | Description |
|--------|-------|-------------|
| `admin/` | 6 files | Admin panel: dashboard, users, plant types, activity types, database viewer, audit logs |
| `auth/` | 4 files | Google OAuth button, email form, divider, barrel exports |
| `garden/` | 9 files | Plant cards, activity cards, calendar, modals, notifications, empty states |
| `ui/` | 40+ files | Shadcn UI components (button, card, dialog, form, etc.) |

### `/src/hooks/`

| File | Description |
|------|-------------|
| `useAuth.tsx` | Auth context with Google + email auth, session persistence, admin detection |
| `useGardenStore.ts` | Garden state: plants, activities, schedules, notifications, CRUD |
| `useAdminData.ts` | TanStack Query hooks for admin panel data |
| `useUserProfile.tsx` | User profile fetching and management |
| `usePushNotifications.tsx` | PWA push notification handling |
| `use-toast.ts` | Toast notification hook |
| `use-mobile.tsx` | Mobile viewport detection |

### `/src/services/admin/`

| File | Description |
|------|-------------|
| `statsService.ts` | Dashboard stats: total users, plants, activities, completed |
| `userService.ts` | User operations: list, toggle role, delete |
| `plantTypeService.ts` | Plant type CRUD operations |
| `activityTypeService.ts` | Activity type CRUD operations |
| `auditLogService.ts` | Audit log retrieval |
| `index.ts` | Barrel exports for all admin services |

### `/src/pages/`

| File | Description |
|------|-------------|
| `Index.tsx` | Main garden dashboard with plants, activities, calendar |
| `Auth.tsx` | Login/signup page with Google + email options |
| `Admin.tsx` | Admin panel with tabbed navigation |
| `Install.tsx` | PWA installation instructions |
| `NotFound.tsx` | 404 error page |

### `/src/lib/`

| File | Description |
|------|-------------|
| `utils.ts` | Utility functions: `cn()` for class merging |
| `gardenData.ts` | Static data: frequency options, type interfaces |

### `/src/types/`

| File | Description |
|------|-------------|
| `admin.ts` | Admin-specific TypeScript interfaces |

### `/src/integrations/supabase/`

| File | Description |
|------|-------------|
| `client.ts` | **AUTO-GENERATED** - Initialized Supabase client |
| `types.ts` | **AUTO-GENERATED** - Database table TypeScript types |

---

## 🗄️ Database Schema

| Table | Purpose | RLS Policy |
|-------|---------|------------|
| `profiles` | User profile data (email, phone, name) | Users see own, admins see all |
| `plants` | User's plants with type reference | Users see own, admins see all |
| `activities` | Scheduled care activities | Users see own only |
| `completed_activities` | Activity completion history | Users see own only |
| `plant_types` | Reference: plant categories | Public read, admin write |
| `activity_types` | Reference: activity categories | Public read, admin write |
| `user_roles` | Admin role assignments | Users see own, admins see all |
| `audit_logs` | System audit trail | Admins see all, users can insert own |

---

## 🔒 Security

- **Role-based Access**: Roles stored in separate `user_roles` table (not on profiles)
- **Server-side Validation**: Admin checks via `has_role()` database function
- **RLS Policies**: All tables protected with row-level security
- **No Client-side Secrets**: Admin status verified server-side

---

## 🚀 Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **UI**: Shadcn/ui components
- **State**: TanStack Query (React Query)
- **Backend**: Lovable Cloud (Supabase)
- **Auth**: Supabase Auth with Google OAuth + email/password
- **PWA**: vite-plugin-pwa

---

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```
