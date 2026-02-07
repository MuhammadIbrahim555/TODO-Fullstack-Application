# Phase II – Frontend-First: Next.js Todo Dashboard & Authentication

## Objective

Create a professional, modern, and responsive Next.js frontend for the multi-user Todo application that provides an exceptional user experience. The frontend will include authentication flows, a task management dashboard, and a centralized API client that integrates with Better Auth for JWT handling. This frontend-first approach will establish the UI/UX foundation that will connect to the FastAPI backend when available.

## Scope & Approach (Frontend-First)

This specification focuses exclusively on the frontend implementation with the following approach:

- Develop a complete frontend application using Next.js 16+ with App Router
- Implement authentication using Better Auth client-side components/hooks
- Create a responsive task management dashboard with CRUD functionality
- Build a centralized API client that handles JWT attachment
- Establish professional UI/UX with modern design principles
- Prepare for seamless integration with the backend API when available (initially using mocks if needed)

The frontend will be built in the `/frontend` directory as specified in the constitution, maintaining separation from backend concerns while establishing the interface contracts.

## UI/UX Design Principles & Aesthetic

### Visual Identity
- **Color Palette**: Use Tailwind's blue/gray/neutral shades with subtle accent colors
  - Primary: slate-800, blue-600
  - Secondary: gray-200, gray-300
  - Accent: blue-500, blue-600
  - Status: green-500 (success), amber-500 (warning), red-500 (error)
- **Typography**: Clean, readable fonts with clear hierarchy using Tailwind classes
- **Spacing**: Consistent padding/margin using Tailwind's spacing scale (4px increments)

### Design Philosophy
- Minimalist yet warm aesthetic that feels premium
- Clear visual hierarchy with appropriate contrast
- Consistent iconography using lucide-react
- Smooth transitions and micro-interactions for enhanced UX
- Mobile-first responsive design that scales elegantly to desktop

### Accessibility
- Semantic HTML structure
- Proper ARIA attributes for interactive elements
- Keyboard navigation support
- Sufficient color contrast ratios
- Focus states for interactive elements

## Page Structure & Routing

### Route Map
```
/
├── / (Landing Page)
├── /login (Login Page)
├── /signup (Signup Page)
├── /tasks (Dashboard - Protected)
│   ├── /tasks/add (Add Task - Protected)
│   └── /tasks/[id]/edit (Edit Task - Protected)
└── /profile (User Profile - Protected)
```

### Layout Structure
- **Root Layout** (`app/layout.tsx`): Global styles, metadata, and providers
- **Protected Layout** (`app/(protected)/layout.tsx`): Navigation header with user controls
- **Public Layout** (`app/(public)/layout.tsx`): Simple layout for auth pages

### Authentication Flow
1. Unauthenticated users accessing protected routes are redirected to `/login`
2. Login page has form with email/password and link to signup
3. Signup page has form with email/password/name and link to login
4. Successful authentication redirects to `/tasks`
5. Logout functionality clears session and redirects to `/login`

## Detailed Functional Requirements

### 1. Authentication Pages

#### Landing Page (`/`)
- Simple landing page for unauthenticated users
- Call-to-action buttons linking to `/login` and `/signup`
- Brief description of the application's purpose
- If authenticated, redirect to `/tasks`

#### Login Page (`/login`)
- Email and password input fields
- Form validation with error messaging
- Link to signup page
- Submit button with loading state
- Password reset functionality (future enhancement)

#### Signup Page (`/signup`)
- Email, password, and optional name input fields
- Form validation with error messaging
- Link to login page
- Submit button with loading state
- Terms of service agreement checkbox

### 2. Protected Dashboard (`/tasks`)

#### Header Component
- User avatar and display name
- Logout button
- Mobile-responsive hamburger menu for smaller screens
- Dark mode toggle (optional but high polish)

#### Task Dashboard
- **Page Header**: "My Tasks" title and "Add Task" button
- **Empty State**: Friendly illustration and message with "Add your first task" button
- **Task List**: Grid/card layout showing tasks with:
  - Checkbox to mark complete/incomplete (with strikethrough effect)
  - Task title (strikethrough if completed)
  - Description (truncated with expand option)
  - Created date
  - Action buttons: Edit, Delete

#### Add Task Modal/Form
- Modal overlay with form fields
- Title field (required)
- Description field (optional)
- Cancel and Submit buttons
- Form validation with error messaging

#### Edit Task Modal/Form
- Pre-filled with existing task data
- Same fields as Add Task
- Cancel and Update buttons
- Form validation with error messaging

#### Delete Confirmation Dialog
- Modal with confirmation message
- Cancel and Delete buttons
- Visual indication of destructive action

### 3. API Client Specification

#### Centralized API Client (`lib/api.ts`)
- Base URL configurable via environment variable
- Automatic JWT attachment to requests using Better Auth session
- Standardized request/response handling
- Error handling with appropriate user feedback
- Type-safe request/response interfaces

#### API Endpoints to Implement
- `GET /api/tasks` - Retrieve user's tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `PATCH /api/tasks/{id}/complete` - Toggle task completion

#### Request/Response Types
```typescript
// Task interface matching Phase I model
interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string; // ISO 8601 timestamp
  user_id: string; // For reference only (read-only)
}
```

### 4. Loading and Error States

#### Loading States
- Skeleton loaders for task cards during data fetch
- Loading indicators on form submissions
- Global loading spinner for page transitions

#### Error Handling
- Toast notifications for API errors using sonner
- Form-specific error messages
- Global error boundary for unexpected errors
- Network error detection and messaging

#### Optimistic Updates (Nice-to-Have)
- Update UI immediately on user action
- Rollback on API failure
- Visual indication of pending operations

## Component Inventory

### Core Components
- `AuthForm` - Shared component for login/signup forms
- `TaskCard` - Display individual task with actions
- `TaskForm` - Reusable form for add/edit operations
- `Button` - Styled button component with variants (primary, secondary, danger)
- `Modal` - Reusable modal/dialog component
- `Toast` - Notification component using sonner
- `Header` - Navigation header with user controls

### Layout Components
- `ProtectedLayout` - Wrapper for authenticated routes
- `PublicLayout` - Wrapper for public routes
- `ThemeProvider` - Dark mode context provider

### Utility Components
- `LoadingSpinner` - Visual indicator for loading states
- `EmptyState` - Display when no tasks exist
- `Skeleton` - Placeholder for loading content

## Non-Functional Requirements

### Performance
- Initial page load under 3 seconds
- Subsequent navigation under 500ms
- Efficient data fetching and caching
- Code splitting for optimal bundle sizes

### Security
- JWT tokens handled securely via Better Auth
- No sensitive data stored in localStorage
- Proper input sanitization
- Secure communication via HTTPS in production

### Compatibility
- Support for modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile, tablet, and desktop
- Touch-friendly interface for mobile devices

### Code Quality
- TypeScript type safety throughout
- Comprehensive component documentation
- Consistent code formatting with ESLint/Prettier
- Small, focused components with single responsibilities

## Acceptance Criteria & Demo Flow

### User Journey
1. **New User Registration**: Navigate to `/signup`, create account, receive confirmation
2. **Login**: Navigate to `/login`, authenticate successfully, redirect to `/tasks`
3. **Task Creation**: Click "Add Task", fill form, submit, see new task appear
4. **Task Viewing**: See all tasks in organized grid/list format
5. **Task Editing**: Click edit icon, modify details, save changes
6. **Task Completion**: Click checkbox to mark task as complete/incomplete
7. **Task Deletion**: Click delete icon, confirm, see task removed
8. **Logout**: Click logout, return to login page

### Technical Verification
- All routes properly protected/authenticated
- API calls include JWT tokens automatically
- Loading and error states handled gracefully
- Responsive design works on mobile and desktop
- Form validation prevents invalid submissions
- No console errors or warnings in development
- Consistent with Phase I task model (title, description, completed status)

### Visual Verification
- Professional, modern UI that would impress hackathon judges
- Consistent color scheme and typography
- Smooth animations and transitions
- Proper spacing and alignment
- Accessible color contrast and focus states
- Mobile-responsive layout that works well on all screen sizes

### Performance Verification
- Fast initial load times
- Smooth interactions without jank
- Efficient data updates
- Optimized images and assets