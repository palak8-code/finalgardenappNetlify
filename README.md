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
├── components/
│   ├── admin/                    # Admin panel components
│   │   ├── AdminDashboard.tsx    # Stats overview
│   │   ├── AdminUsers.tsx        # User management
│   │   ├── AdminPlantTypes.tsx   # Plant type CRUD
│   │   ├── AdminActivityTypes.tsx # Activity type CRUD
│   │   └── AdminDatabaseViewer.tsx # Raw database viewer
│   ├── auth/                     # Authentication components
│   │   ├── GoogleSignInButton.tsx # Google OAuth button
│   │   ├── EmailPasswordForm.tsx  # Email/password form
│   │   ├── AuthDivider.tsx        # Visual separator
│   │   └── index.ts              # Barrel exports
│   ├── garden/                   # Garden components
│   │   ├── PlantCard.tsx
│   │   ├── ActivityCard.tsx
│   │   ├── CalendarView.tsx
│   │   └── ...
│   └── ui/                       # Shadcn UI components
├── hooks/
│   ├── useAuth.tsx               # Authentication state & methods
│   ├── useAdminData.ts           # Admin data fetching hooks
│   └── useGardenStore.ts         # Garden state management
├── pages/
│   ├── Index.tsx                 # Main garden view
│   ├── Admin.tsx                 # Admin panel
│   ├── Auth.tsx                  # Login/signup (Google + Email)
│   └── Install.tsx               # PWA installation
├── services/
│   └── admin/                    # Service layer
│       ├── statsService.ts       # Dashboard statistics
│       ├── userService.ts        # User CRUD operations
│       ├── plantTypeService.ts   # Plant type CRUD
│       ├── activityTypeService.ts # Activity type CRUD
│       └── index.ts              # Service exports
├── types/
│   └── admin.ts                  # Admin type definitions
└── integrations/
    └── supabase/
        ├── client.ts             # Supabase client (auto-generated)
        └── types.ts              # Database types (auto-generated)
```

---

## 🏗️ Modular Architecture

### 1. Users Module (`useAuth.tsx`)

Handles authentication and user state:

```typescript
const { user, isAdmin, signIn, signUp, signOut } = useAuth();
```

- **Authentication**: Email/password + Google OAuth via Supabase Auth
- **Session Management**: Automatic session persistence and refresh
- **Admin Detection**: Checks `user_roles` table for admin privileges
- **Protected Routes**: Components can check `isAdmin` for access control

### 2. Auth Components Module (`components/auth/`)

Modular authentication UI components:

| Component | Purpose |
|-----------|---------|
| `GoogleSignInButton` | Google OAuth sign-in with loading state |
| `EmailPasswordForm` | Email/password form with Zod validation |
| `AuthDivider` | Visual separator between auth methods |
| `index.ts` | Barrel exports for clean imports |

### 2. Admin Module (`components/admin/`)

Modular admin components with separation of concerns:

| Component | Purpose |
|-----------|---------|
| `AdminDashboard` | Displays stats (users, plants, activities) |
| `AdminUsers` | Manage users, toggle admin roles, delete users |
| `AdminPlantTypes` | CRUD for plant types with icons |
| `AdminActivityTypes` | CRUD for activity types with colors |
| `AdminDatabaseViewer` | Raw table viewer with pagination/filtering |

**Hook Layer** (`useAdminData.ts`):
```typescript
// Query hooks
useAdminStats()
useAdminUsers()
useAdminPlantTypes()
useAdminActivityTypes()

// Mutation hooks
useToggleAdminRole()
useDeleteUser()
useCreatePlantType()
useUpdatePlantType()
useDeletePlantType()
// ... etc
```

**Service Layer** (`services/admin/`):
```typescript
// Direct Supabase calls abstracted into services
statsService.getDashboardStats()
userService.getAllUsers()
plantTypeService.create({ name, icon })
activityTypeService.update(id, { name, icon, color })
```

### 3. Database Module (Lovable Cloud/Supabase)

#### Tables

| Table | Purpose | RLS |
|-------|---------|-----|
| `profiles` | User profile data (email, phone) | User sees own, admins see all |
| `plants` | User's plants | User sees own, admins see all |
| `activities` | Scheduled care activities | User sees own only |
| `completed_activities` | Activity completion records | User sees own only |
| `plant_types` | Reference data for plant categories | Everyone reads, admins write |
| `activity_types` | Reference data for activity types | Everyone reads, admins write |
| `user_roles` | Admin role assignments | User sees own, admins see all |

#### Current Reference Data

**Plant Types (9):**
- 🪴 Indoor Plant, 🌳 Outdoor Plant, 🌵 Succulent
- 🌿 Herb, 🌸 Flowering Plant, 🌿 Fern
- 🌵 Cactus, 🥬 Vegetable, 🌱 Palak Added

**Activity Types (5):**
- 💧 Watering (blue)
- 💦 Misting (cyan)
- 🌱 Fertilizing (green)
- ✂️ Pruning (orange)
- 🪴 Repotting (brown)

#### Current Users (3)

| Email | Status |
|-------|--------|
| palak.vasani11@gmail.com | User |
| palak.vasani25@gmail.com | Admin |
| genaipoc11@gmail.com | User |

#### Row-Level Security (RLS)

All tables have RLS enabled with policies:
- Users can only access their own data
- Admins have elevated access via `has_role()` function
- Reference tables (plant_types, activity_types) are publicly readable

---

## 🔒 Security

- **Role-based Access**: Roles stored in separate `user_roles` table (not on profiles)
- **Server-side Validation**: Admin checks via `has_role()` database function
- **RLS Policies**: All tables protected with row-level security
- **No Client-side Secrets**: Admin status verified server-side

---

## 🚀 Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **UI**: Shadcn/ui components
- **State**: TanStack Query (React Query)
- **Backend**: Lovable Cloud (Supabase)
- **Auth**: Supabase Auth with Google OAuth + email/password
- **PWA**: vite-plugin-pwa

---

## 📊 Complete Code Folder Documentation

| Folder/File | Type | Description |
|-------------|------|-------------|
| `src/` | Directory | Main source code directory |
| `src/components/` | Directory | Reusable React components |
| `src/components/admin/` | Module | Admin panel components |
| `src/components/admin/AdminDashboard.tsx` | Component | Dashboard with statistics cards |
| `src/components/admin/AdminUsers.tsx` | Component | User list with role management |
| `src/components/admin/AdminPlantTypes.tsx` | Component | Plant type CRUD interface |
| `src/components/admin/AdminActivityTypes.tsx` | Component | Activity type CRUD interface |
| `src/components/admin/AdminDatabaseViewer.tsx` | Component | Raw table viewer with pagination |
| `src/components/auth/` | Module | Authentication UI components |
| `src/components/auth/GoogleSignInButton.tsx` | Component | Google OAuth button with icon |
| `src/components/auth/EmailPasswordForm.tsx` | Component | Form with Zod validation |
| `src/components/auth/AuthDivider.tsx` | Component | Visual "or" separator |
| `src/components/auth/index.ts` | Export | Barrel exports for auth components |
| `src/components/garden/` | Module | Garden/plant management components |
| `src/components/garden/PlantCard.tsx` | Component | Individual plant display |
| `src/components/garden/ActivityCard.tsx` | Component | Activity reminder card |
| `src/components/garden/CalendarView.tsx` | Component | Monthly calendar view |
| `src/components/garden/AddPlantModal.tsx` | Component | Modal for adding plants |
| `src/components/garden/AddActivityModal.tsx` | Component | Modal for adding activities |
| `src/components/garden/EmptyState.tsx` | Component | Empty state display |
| `src/components/garden/NotificationCard.tsx` | Component | Notification display |
| `src/components/ui/` | Module | Shadcn UI component library |
| `src/hooks/` | Directory | Custom React hooks |
| `src/hooks/useAuth.tsx` | Hook | Authentication context provider |
| `src/hooks/useAdminData.ts` | Hook | TanStack Query hooks for admin |
| `src/hooks/useGardenStore.ts` | Hook | Garden state with Supabase sync |
| `src/hooks/use-toast.ts` | Hook | Toast notification hook |
| `src/hooks/use-mobile.tsx` | Hook | Mobile detection hook |
| `src/pages/` | Directory | Route page components |
| `src/pages/Index.tsx` | Page | Main garden dashboard |
| `src/pages/Auth.tsx` | Page | Login/signup with Google + email |
| `src/pages/Admin.tsx` | Page | Admin panel with tabs |
| `src/pages/Install.tsx` | Page | PWA installation guide |
| `src/pages/NotFound.tsx` | Page | 404 error page |
| `src/services/` | Directory | Business logic layer |
| `src/services/admin/` | Module | Admin service functions |
| `src/services/admin/statsService.ts` | Service | Dashboard statistics API |
| `src/services/admin/userService.ts` | Service | User CRUD operations |
| `src/services/admin/plantTypeService.ts` | Service | Plant type CRUD |
| `src/services/admin/activityTypeService.ts` | Service | Activity type CRUD |
| `src/services/admin/index.ts` | Export | Barrel exports for services |
| `src/types/` | Directory | TypeScript type definitions |
| `src/types/admin.ts` | Types | Admin-specific interfaces |
| `src/integrations/` | Directory | External service integrations |
| `src/integrations/supabase/` | Module | Supabase configuration |
| `src/integrations/supabase/client.ts` | Client | Auto-generated Supabase client |
| `src/integrations/supabase/types.ts` | Types | Auto-generated DB types |
| `src/lib/` | Directory | Utility functions |
| `src/lib/utils.ts` | Utility | Common helper functions (cn) |
| `src/lib/gardenData.ts` | Utility | Garden-related utilities |
| `public/` | Directory | Static assets |
| `public/pwa-192x192.png` | Asset | PWA icon (small) |
| `public/pwa-512x512.png` | Asset | PWA icon (large) |
| `public/robots.txt` | Config | Search engine directives |
| `supabase/` | Directory | Supabase configuration |
| `supabase/config.toml` | Config | Project settings |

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
