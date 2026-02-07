# Implementation Plan - Phase II Frontend Milestone: Next.js Todo Dashboard & Authentication

## Technical Context

- **Project**: Hackathon Todo - Phase II Frontend-First Implementation
- **Framework**: Next.js 16+ with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Authentication**: Better Auth with JWT
- **Icons**: lucide-react
- **Toasts**: sonner
- **Monorepo Location**: /frontend/

## Constitution Check

Based on the project constitution, this plan confirms compliance with:

- ✅ Monorepo structure: Building in /frontend/ directory
- ✅ Technology stack: Next.js 16+, TypeScript, Tailwind CSS
- ✅ Authentication: Using Better Auth with JWT
- ✅ Server Components by default; Client Components only for interactivity
- ✅ Centralized API client in /lib/api.ts that attaches JWT
- ✅ Mobile-first responsive design with Tailwind
- ✅ Protected routes that redirect to login when not authenticated
- ✅ Type hints everywhere (TypeScript)
- ✅ Following Agentic Dev Stack: Spec → Plan → Task → Implement

## Implementation Phases

### Phase 1: Project Setup & Foundation

#### 1.1 Project Structure & Initial Files
- Create /frontend/ directory with proper Next.js structure
- Initialize package.json with required dependencies
- Create basic folder structure: /app/, /components/, /lib/, /hooks/, /types/, /utils/
- Set up tsconfig.json with proper Next.js configuration

#### 1.2 Global Configuration
- Create root layout (app/layout.tsx) with metadata
- Configure Tailwind CSS (globals.css, tailwind.config.ts)
- Set up environment variables (.env.local template)
- Configure ESLint and Prettier with Next.js defaults

#### 1.3 Better Auth Setup
- Install and configure Better Auth with JWT plugin
- Create auth provider wrapper
- Set up initial auth pages routing structure

#### 1.4 Foundational Components
- Create base Button component with variants (primary, secondary, danger)
- Create Input and Label components
- Create Card component for UI consistency

### Phase 2: Authentication System

#### 2.1 Auth Pages Structure
- Create /login page with basic layout
- Create /signup page with basic layout
- Set up public layout wrapper for auth pages

#### 2.2 Login Page Implementation
- Implement login form with email/password fields
- Add form validation and error handling
- Connect to Better Auth login functionality
- Add link to signup page

#### 2.3 Signup Page Implementation
- Implement signup form with email/password/name fields
- Add form validation and error handling
- Connect to Better Auth signup functionality
- Add link to login page

#### 2.4 Protected Routes & Layout
- Create protected layout wrapper
- Implement authentication guard
- Create header component with user info and logout
- Redirect unauthenticated users to login

### Phase 3: Core UI Components

#### 3.1 Task-Related Components
- Create TaskCard component to display individual tasks
- Create TaskForm component for add/edit operations
- Implement checkbox with strikethrough for completed tasks
- Add truncate/expansion for descriptions

#### 3.2 Modal & Dialog Components
- Create reusable Modal component
- Create confirmation dialog for delete operations
- Implement modal backdrop and close functionality

#### 3.3 Toast Notifications
- Integrate sonner for toast notifications
- Create success, error, and info toast variants
- Implement toast positioning and timing

#### 3.4 Loading & Empty States
- Create LoadingSpinner component
- Create Skeleton components for task cards
- Create EmptyState component for empty task list

### Phase 4: Task Dashboard Implementation

#### 4.1 Dashboard Page Structure
- Create /tasks page with header and "Add Task" button
- Implement basic layout with responsive grid
- Add empty state display when no tasks exist

#### 4.2 Task List Rendering
- Fetch and display tasks from API (mock initially)
- Render tasks using TaskCard components
- Implement responsive grid layout (stacked on mobile, grid on desktop)

#### 4.3 Add Task Functionality
- Implement "Add Task" button that opens modal
- Create form for adding new tasks (title required, description optional)
- Handle form submission and validation

#### 4.4 Edit Task Functionality
- Add edit button to each task card
- Pre-populate form with existing task data
- Handle update submission and validation

### Phase 5: API Integration Layer

#### 5.1 API Client Setup
- Create centralized API client in /lib/api.ts
- Implement base URL configuration from environment
- Add automatic JWT attachment using Better Auth session
- Create standardized request/response handlers

#### 5.2 API Endpoint Definitions
- Define GET /api/tasks endpoint call
- Define POST /api/tasks endpoint call
- Define PUT /api/tasks/{id} endpoint call
- Define DELETE /api/tasks/{id} endpoint call
- Define PATCH /api/tasks/{id}/complete endpoint call

#### 5.3 Mock Data Layer
- Implement temporary mock data layer
- Create mock functions that simulate API responses
- Allow easy transition from mock to real API

#### 5.4 Error Handling
- Implement error response handling
- Create user-friendly error messages
- Add toast notifications for API errors

### Phase 6: Task Operations & UI Logic

#### 6.1 Task Creation Flow
- Connect Add Task form to API client
- Handle successful creation with toast notification
- Refresh task list after creation
- Close modal after successful submission

#### 6.2 Task Update Flow
- Connect Edit Task form to API client
- Handle successful update with toast notification
- Update task in the UI after successful edit
- Close modal after successful submission

#### 6.3 Task Deletion Flow
- Implement delete confirmation dialog
- Connect delete button to API client
- Handle successful deletion with toast notification
- Remove task from UI after successful deletion

#### 6.4 Task Completion Toggle
- Connect checkbox toggle to API client
- Handle successful completion toggle with visual feedback
- Update task status in UI immediately
- Show appropriate toast notification

### Phase 7: Polish & Enhancements

#### 7.1 Responsive Design Refinement
- Fine-tune mobile responsiveness
- Adjust grid layouts for different screen sizes
- Optimize touch targets for mobile devices
- Test on various device sizes

#### 7.2 Animation & Micro-interactions
- Add smooth transitions between states
- Implement loading states for all operations
- Add subtle animations to UI interactions
- Optimize perceived performance

#### 7.3 Accessibility Improvements
- Add proper ARIA attributes to interactive elements
- Ensure keyboard navigation works properly
- Add focus states for all interactive elements
- Verify sufficient color contrast ratios

#### 7.4 Dark Mode (Optional High Polish)
- Implement dark mode toggle
- Create dark mode color scheme
- Store user preference in localStorage
- Apply consistent dark mode styling throughout

### Phase 8: Testing & Documentation

#### 8.1 Manual Testing
- Test complete user flow: signup → login → CRUD tasks
- Verify responsive design on mobile and desktop
- Test all form validations and error states
- Verify JWT attachment in all API calls

#### 8.2 Browser Compatibility
- Test in Chrome, Firefox, Safari, and Edge
- Verify functionality across different browsers
- Check for any browser-specific issues

#### 8.3 Performance Optimization
- Optimize bundle size
- Implement code splitting where appropriate
- Optimize images and assets
- Verify page load times

#### 8.4 Documentation Updates
- Update README.md with frontend setup instructions
- Document API client usage
- Add contribution guidelines for frontend

## Project Setup & Structure

### Proposed /frontend/ folder layout:
```
frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── signup/
│   │       └── page.tsx
│   ├── (protected)/
│   │   ├── layout.tsx
│   │   ├── tasks/
│   │   │   ├── page.tsx
│   │   │   ├── add/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── edit/
│   │   │           └── page.tsx
│   │   └── profile/
│   │       └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── modal.tsx
│   │   ├── toast.tsx
│   │   └── skeleton.tsx
│   ├── auth/
│   │   ├── auth-form.tsx
│   │   └── header.tsx
│   ├── tasks/
│   │   ├── task-card.tsx
│   │   ├── task-form.tsx
│   │   └── empty-state.tsx
│   └── loading-spinner.tsx
├── lib/
│   ├── api.ts
│   ├── auth.ts
│   └── utils.ts
├── hooks/
│   ├── use-toast.ts
│   └── use-media-query.ts
├── types/
│   ├── index.ts
│   └── auth.ts
├── .env.local (template: .env.local.example)
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

### Key files to create first:
- `package.json` - Initialize with required dependencies
- `tsconfig.json` - TypeScript configuration for Next.js
- `tailwind.config.ts` - Tailwind configuration with custom theme
- `postcss.config.mjs` - PostCSS configuration for Tailwind
- `app/layout.tsx` - Root layout with metadata and providers
- `app/page.tsx` - Landing page with auth redirection
- `app/globals.css` - Global styles and Tailwind directives

### Environment setup:
- `NEXT_PUBLIC_API_URL` - Base URL for API calls
- `BETTER_AUTH_SECRET` - Secret for JWT signing
- `BETTER_AUTH_URL` - Base URL for Better Auth

## Dependencies & Tooling

### Required packages to install:
- next@latest (v16+)
- react@latest
- react-dom@latest
- typescript
- @types/node
- @types/react
- @types/react-dom
- tailwindcss
- postcss
- autoprefixer
- better-auth
- lucide-react
- sonner
- clsx
- tailwind-merge

### Package manager:
- Using npm for frontend dependencies (as per constitution)

## Core Components Inventory

### Foundational Components (Priority 1):
- `Button` - Styled button with variants (primary, secondary, danger)
- `Input` - Styled input field with label
- `Card` - Container with consistent styling

### Authentication Components (Priority 2):
- `AuthForm` - Shared component for login/signup forms
- `Header` - Navigation header with user controls

### Task Components (Priority 3):
- `TaskCard` - Display individual task with actions
- `TaskForm` - Reusable form for add/edit operations

### UI Enhancement Components (Priority 4):
- `Modal` - Reusable modal/dialog component
- `Toast` - Notification component using sonner
- `LoadingSpinner` - Visual indicator for loading states
- `EmptyState` - Display when no tasks exist
- `Skeleton` - Placeholder for loading content

## Mocking Strategy

### Until Backend Ready:
- Use localStorage for temporary task storage
- Create mock API functions that simulate network delays
- Implement API client with switch between mock/real modes
- Maintain identical interfaces between mock and real API

### Transition Plan:
- Abstract API calls behind consistent interface
- Easy toggle between mock and real API
- Maintain same data structures throughout transition

## Deliverables Checklist

### Key files created/modified in /frontend/:
- All files in the proposed folder structure above
- Complete authentication flow (login, signup, protected routes)
- Full task CRUD functionality (create, read, update, delete, toggle complete)
- Responsive UI with mobile-first design
- Centralized API client with JWT handling
- Comprehensive component library
- Proper error handling and loading states

### "Complete frontend milestone" definition:
- User can signup → login → see empty task list → add task → see it → edit → delete → mark complete
- All UI elements are responsive and accessible
- All API calls include JWT tokens automatically
- Loading and error states are handled gracefully
- Application performs well on both mobile and desktop
- No console errors or warnings in development

### Verification:
- Manual browser testing on mobile and desktop
- Verify all user flows work as expected
- Confirm JWT tokens are attached to all API calls
- Test responsive design across different screen sizes
- Verify form validations work properly

## Risks & Safeguards

### Potential Risks:
- Tight coupling to backend implementation
- Regression in auth flows during development
- Console errors affecting user experience
- Poor performance due to inefficient rendering

### Safeguards:
- Abstract API layer to prevent tight coupling
- Thorough testing of auth flows after each iteration
- Regular cleanup of console errors and warnings
- Performance monitoring and optimization throughout development
- Consistent code reviews focusing on maintainability