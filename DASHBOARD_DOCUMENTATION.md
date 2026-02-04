/**
 * EMPLOYEE MANAGEMENT PORTAL - HOME DASHBOARD
 * Comprehensive Documentation Guide
 * 
 * Last Updated: 2024
 * Angular Version: 21+
 * Architecture: Standalone Components with Signals
 */

# Employee Management Portal - Dashboard Documentation

## Overview

The Home Dashboard is the primary interface for the Employee Management Portal. It provides a comprehensive view of:
- **Holidays & Events Calendar** - Track company holidays and important dates
- **Work Progress** - Monitor task completion status across projects
- **Pending Approvals** - Review and approve various organizational requests
- **Real-time Notifications** - Stay informed with system alerts and updates
- **Important Announcements** - View organizational circulars and notices

## Component Architecture

### Layout Structure
```
┌─────────────────────────────────────────────────────────────┐
│                    Dashboard Header                          │
│  (Logo, Title, Search, Notifications, User Profile)         │
├──────────┬──────────────────────────────────────────────────┤
│          │                                                    │
│ Sidebar  │              Main Content Area                    │
│          │                                                    │
│ (Nav)    │  ┌──────────────────┬──────────────────┐         │
│          │  │                  │                  │          │
│          │  │   LEFT COLUMN    │   RIGHT COLUMN   │         │
│          │  │  ┌────────────┐  │  ┌────────────┐  │         │
│          │  │  │ Holidays   │  │  │Notifications          │
│          │  │  │ Calendar   │  │  │Panel       │  │         │
│          │  │  └────────────┘  │  └────────────┘  │         │
│          │  │                  │                  │          │
│          │  │  ┌────────────┐  │  ┌────────────┐  │         │
│          │  │  │Work        │  │  │Announcements          │
│          │  │  │Progress    │  │  │Panel       │  │         │
│          │  │  └────────────┘  │  └────────────┘  │         │
│          │  │                  │                  │          │
│          │  │  ┌────────────┐  │                  │         │
│          │  │  │Approvals   │  │                  │         │
│          │  │  │Card        │  │                  │         │
│          │  │  └────────────┘  │                  │         │
│          │  └──────────────────┴──────────────────┘         │
└──────────┴──────────────────────────────────────────────────┘
```

## File Structure

```
src/app/
├── employee/
│   └── dashboard/
│       ├── pages/
│       │   └── dashboard-home/
│       │       ├── dashboard-home.ts          (Main component)
│       │       ├── dashboard-home.html        (Layout template)
│       │       └── dashboard-home.scss        (Grid styling)
│       │
│       ├── components/
│       │   ├── dashboard-header/
│       │   │   ├── dashboard-header.ts        (Header logic)
│       │   │   ├── dashboard-header.html      (Header template)
│       │   │   └── dashboard-header.scss      (Header styles)
│       │   │
│       │   ├── dashboard-sidebar/
│       │   │   ├── dashboard-sidebar.ts       (Sidebar logic)
│       │   │   ├── dashboard-sidebar.html     (Sidebar template)
│       │   │   └── dashboard-sidebar.scss     (Sidebar styles)
│       │   │
│       │   ├── holiday-calendar-card/
│       │   │   ├── holiday-calendar-card.ts
│       │   │   ├── holiday-calendar-card.html
│       │   │   └── holiday-calendar-card.scss
│       │   │
│       │   ├── task-progress-card/
│       │   │   ├── task-progress-card.ts
│       │   │   ├── task-progress-card.html
│       │   │   └── task-progress-card.scss
│       │   │
│       │   ├── approvals-card/
│       │   │   ├── approvals-card.ts
│       │   │   ├── approvals-card.html
│       │   │   └── approvals-card.scss
│       │   │
│       │   ├── notifications-panel/
│       │   │   ├── notifications-panel.ts
│       │   │   ├── notifications-panel.html
│       │   │   └── notifications-panel.scss
│       │   │
│       │   └── announcements-panel/
│       │       ├── announcements-panel.ts
│       │       ├── announcements-panel.html
│       │       └── announcements-panel.scss
│       │
│       └── dashboard.module.ts (optional barrel export)
│
└── shared/
    ├── models/
    │   └── dashboard.models.ts    (Type definitions)
    │
    └── services/
        └── dashboard-data.service.ts (Data provisioning)
```

## Component Details

### 1. Dashboard Home (Main Container)
**File**: `dashboard-home.ts`
**Purpose**: Orchestrates all child components and manages sidebar state

**Key Features**:
- Injects `DashboardDataService`
- Manages sidebar collapsed state using Signals
- Implements 2-column grid layout
- OnPush change detection for performance

**Key Methods**:
```typescript
toggleSidebar(): void         // Toggle sidebar collapse state
ngOnInit(): void              // Load dashboard data on init
```

**State Management**:
- `sidebarCollapsed: WritableSignal<boolean>` - Controls sidebar visibility

### 2. Dashboard Header
**File**: `dashboard-header.ts`
**Purpose**: Fixed top navigation and user context

**Features**:
- Logo and portal title
- Search functionality placeholder
- Notification dropdown
- User profile menu with logout

**Key Methods**:
```typescript
toggleUserMenu(): void                   // Toggle user profile dropdown
toggleNotifications(): void              // Toggle notification dropdown
logout(): void                           // Handle user logout
closeMenus(): void                       // Close all dropdown menus
```

**Signals**:
- `showUserMenu: WritableSignal<boolean>` - User menu visibility
- `showNotificationDropdown: WritableSignal<boolean>` - Notification dropdown

### 3. Dashboard Sidebar
**File**: `dashboard-sidebar.ts`
**Purpose**: Main navigation with collapsible state

**Menu Items**:
1. Home
2. Employee Directory
3. Attendance
4. Leave Management
5. Work Progress
6. Assignments
7. Notifications
8. Reports
9. My Profile
10. Settings

**Key Methods**:
```typescript
toggleCollapse(): void                   // Toggle sidebar collapse
toggleSubmenu(menuName: string): void   // Expand/collapse submenu
isMenuExpanded(menuName: string): boolean
closeMenu(): void                        // Close all submenus
```

**Signals**:
- `isCollapsed: WritableSignal<boolean>` - Collapse state
- `expandedMenus: WritableSignal<Set<string>>` - Expanded submenu tracking

### 4. Holiday Calendar Card
**File**: `holiday-calendar-card.ts`
**Purpose**: Monthly calendar with holiday highlighting

**Features**:
- Interactive monthly calendar grid
- Holiday highlighting with color codes
- Navigation between months
- Upcoming holidays list preview
- Today button to jump to current date

**Computed Properties**:
```typescript
calendarDays: Signal<(number | null)[]>              // Days in current month
holidaysByDay: Signal<Map<number, Holiday[]>>        // Holidays mapped by day
```

**Key Methods**:
```typescript
previousMonth(): void         // Navigate to previous month
nextMonth(): void             // Navigate to next month
goToToday(): void             // Jump to current month
hasHoliday(day: number): boolean
getHolidaysForDay(day: number): Holiday[]
isToday(day: number): boolean
```

### 5. Task Progress Card
**File**: `task-progress-card.ts`
**Purpose**: Work progress tracking with status breakdown

**Features**:
- Overall completion percentage
- Status breakdown (Completed, In-progress, Pending)
- Progress bars for each status
- Detailed task list

**Computed Properties**:
```typescript
totalTasks: Signal<number>                  // Total task count
completedTasks: Signal<number>              // Completed count
pendingTasks: Signal<number>                // Pending count
inProgressTasks: Signal<number>             // In-progress count
completionPercentage: Signal<number>        // Overall percentage
sortedTasks: Signal<TaskProgress[]>         // Sorted by status
```

**Status Types**:
- `completed` - ✓ (Green) - Task finished
- `in-progress` - ⟳ (Teal) - Currently working
- `pending` - ◯ (Grey) - Not started

### 6. Approvals Card
**File**: `approvals-card.ts`
**Purpose**: Manage pending approvals for various requests

**Features**:
- List of pending approvals
- Type-based icons (leave, course, task, equipment)
- Status badges (pending, approved, rejected)
- Action buttons (Approve/Reject)
- Priority indicators

**Approval Types**:
- `leave` - 🏖️ Leave requests
- `course` - 📚 Course/training requests
- `task` - ✓ Task approvals
- `equipment` - 🖥️ Equipment requests

**Priority Levels**:
- `high` - Red indicator
- `medium` - Amber indicator
- `low` - Green indicator

**Key Methods**:
```typescript
approveRequest(approval: Approval): void
rejectRequest(approval: Approval): void
getTypeIcon(type: string): string
getStatusClass(status: string): string
getPriorityColor(priority: string): string
```

### 7. Notifications Panel
**File**: `notifications-panel.ts`
**Purpose**: Real-time system notifications

**Features**:
- Scrollable notification list
- Unread indicators with pulsing dot
- Type-based color coding
- Timestamp display (relative time)
- Mark as read on click

**Notification Types**:
- `alert` - ⚠️ System alerts
- `message` - 💬 Messages
- `update` - 📢 Updates
- `approval` - ✓ Approval-related
- `deadline` - ⏰ Time-sensitive

**Key Methods**:
```typescript
markAsRead(notification: Notification): void
getTypeIcon(type: string): string
getTypeClass(type: string): string
getRelativeTime(date: string | Date): string
```

### 8. Announcements Panel
**File**: `announcements-panel.ts`
**Purpose**: Important organizational notices

**Features**:
- List of announcements sorted by date
- Type-based color indicators
- Priority levels
- Department info
- Downloadable attachments
- Truncated descriptions

**Announcement Types**:
- `policy` - 📋 Policy updates
- `event` - 📅 Event announcements
- `maintenance` - 🔧 System maintenance
- `holiday` - 🎉 Holiday notices
- `safety` - 🛡️ Safety alerts

**Key Methods**:
```typescript
getTypeIcon(type: string): string
getTypeClass(type: string): string
getPriorityClass(priority: string): string
formatDate(date: string | Date): string
downloadFile(fileName: string): void
```

## Data Model (Types & Interfaces)

```typescript
// Holiday Information
interface Holiday {
  id: string;
  name: string;
  date: string | Date;
}

// Calendar Event
interface CalendarEvent {
  id: string;
  title: string;
  date: string | Date;
  type: 'holiday' | 'event' | 'deadline';
}

// Task Progress Item
interface TaskProgress {
  id: string;
  name: string;
  status: 'completed' | 'in-progress' | 'pending';
  progress: number;    // 0-100%
}

// Approval Request
interface Approval {
  id: string;
  type: 'leave' | 'course' | 'task' | 'equipment';
  title: string;
  requesterName: string;
  status: 'pending' | 'approved' | 'rejected';
  priority: 'high' | 'medium' | 'low';
  requestDate: string | Date;
}

// Notification
interface Notification {
  id: string;
  message: string;
  type: 'alert' | 'message' | 'update' | 'approval' | 'deadline';
  timestamp: string | Date;
  read: boolean;
}

// Announcement
interface Announcement {
  id: string;
  title: string;
  description: string;
  type: 'policy' | 'event' | 'maintenance' | 'holiday' | 'safety';
  priority: 'high' | 'medium' | 'low';
  date: string | Date;
  department: string;
  attachment?: string;   // Optional file URL
}

// Dashboard User
interface DashboardUser {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  avatar?: string;
}

// Complete Dashboard Data
interface DashboardData {
  user: DashboardUser;
  holidays: Holiday[];
  events: CalendarEvent[];
  taskProgress: TaskProgress[];
  approvals: Approval[];
  notifications: Notification[];
  announcements: Announcement[];
}
```

## Service: DashboardDataService

**Location**: `src/app/shared/services/dashboard-data.service.ts`

**Purpose**: Provides reactive data access using Angular Signals

**Key Signal**:
```typescript
dashboardData: WritableSignal<DashboardData | null>
```

**Key Methods**:
```typescript
getDashboardData(): void                    // Load dashboard data
approveRequest(requestId: string): void     // Approve a request
rejectRequest(requestId: string): void      // Reject a request
markNotificationAsRead(notificationId: string): void
```

**Mock Data Included**:
- 7 holidays throughout the year
- 3 upcoming calendar events
- 4 task progress items
- 4 pending approvals
- 4 notifications
- 3 announcements

## Design System

### Color Palette
```scss
// Primary Colors
$primary-dark: #0f766e;        // Dark Teal (primary actions)
$primary-light: #14b8a6;       // Light Teal (accents)

// Status Colors
$success: #10b981;              // Green (completed)
$warning: #f59e0b;              // Amber (pending)
$danger: #dc2626;               // Red (alerts, high priority)
$info: #0ea5e9;                 // Blue (info)

// Neutral
$grey-900: #1e293b;             // Text primary
$grey-700: #475569;             // Text secondary
$grey-600: #64748b;             // Text tertiary
$grey-200: #e2e8f0;             // Borders
$grey-100: #f1f5f9;             // Light backgrounds
$white: #ffffff;                // Pure white
```

### Spacing Scale
```scss
$spacing-xs: 0.25rem;           // 4px
$spacing-sm: 0.5rem;            // 8px
$spacing-base: 0.75rem;         // 12px
$spacing-md: 1rem;              // 16px
$spacing-lg: 1.25rem;           // 20px
$spacing-xl: 1.5rem;            // 24px
$spacing-2xl: 2rem;             // 32px
```

### Border Radius
```scss
$rounded-sm: 0.25rem;           // 4px
$rounded: 0.375rem;             // 6px
$rounded-md: 0.5rem;            // 8px
$rounded-lg: 0.75rem;           // 12px
$rounded-full: 1rem;            // 16px
```

### Typography
```scss
Font Family: System sans-serif (Inter/Roboto fallback)
Font Sizes:
  - XS: 0.75rem   (12px)
  - SM: 0.875rem  (14px)
  - Base: 1rem    (16px)
  - LG: 1.25rem   (20px)

Font Weights:
  - Regular: 400
  - Medium: 500
  - Semibold: 600
  - Bold: 700
```

### Shadows
```scss
Shadow-xs:  0 1px 2px rgba(0, 0, 0, 0.05);
Shadow-sm:  0 1px 3px rgba(0, 0, 0, 0.08);
Shadow-md:  0 4px 6px rgba(0, 0, 0, 0.1);
Shadow-lg:  0 4px 12px rgba(0, 0, 0, 0.12);
```

## Responsive Breakpoints

```scss
Desktop:  1440px and above      // Full layout, all columns visible
Tablet:   768px to 1023px      // Adjusted spacing, stacked on demand
Mobile:   Below 768px          // Single column layout
Small:    Below 480px          // Minimal spacing, optimized touch
```

## Performance Optimizations

### 1. OnPush Change Detection
All components use `changeDetection: 'OnPush'` for optimal performance:
```typescript
@Component({
  changeDetection: 'OnPush'
})
```

### 2. Computed Signals
Data derivations use `computed()` for memoization:
```typescript
completionPercentage = computed(() => {
  const total = this.totalTasks();
  if (total === 0) return 0;
  return Math.round((this.completedTasks() / total) * 100);
});
```

### 3. TrackBy Function
Use `track` in `@for` loops to prevent unnecessary DOM updates:
```html
@for (task of sortedTasks(); track task.id) {
  <!-- Task item -->
}
```

### 4. Lazy Loading
Components are standalone and can be lazy-loaded via routing

## Accessibility Features

### ARIA Labels & Descriptions
- All interactive elements have `aria-label`
- Buttons have descriptive labels
- Form fields have associated labels

### Keyboard Navigation
- Sidebar menu items are keyboard accessible
- Buttons support Enter/Space keys
- Tab order is logical and predictable

### Color Contrast
- All text meets WCAG AA standards
- Important information not conveyed by color alone
- Icons complemented with text labels

### Focus Indicators
- Clear focus rings on interactive elements
- Visible focus states for keyboard users

## Integration Example

```typescript
// Using the dashboard in a route
import { DashboardHomeComponent } from '@dashboard/pages/dashboard-home/dashboard-home';

export const dashboardRoutes = [
  {
    path: 'dashboard',
    component: DashboardHomeComponent,
    data: { title: 'Dashboard' }
  }
];
```

## Customization Guide

### Changing Colors
1. Update color variables in dashboard-home.scss
2. Update component-specific SCSS files
3. Consider all states: hover, active, disabled

### Adding New Widgets
1. Create component in `components/` directory
2. Extend `DashboardData` interface if needed
3. Import and add to `dashboard-home.ts`
4. Add to layout in `dashboard-home.html`

### Modifying Layout
1. Edit grid structure in `dashboard-home.scss`
2. Adjust `grid-template-columns` for different breakpoints
3. Test on multiple screen sizes

## Testing Strategy

### Unit Tests
- Component initialization
- Computed signal calculations
- Method behavior

### Integration Tests
- Service data provisioning
- Component communication via @Input/@Output
- State updates

### E2E Tests
- Full workflow navigation
- Approval request/rejection
- Notification mark as read

## Future Enhancements

1. **Real-time Updates**: WebSocket integration for live data
2. **Advanced Filtering**: Filter tasks/approvals by type/status
3. **Export Functionality**: Export reports to PDF/Excel
4. **Dark Mode**: Dark theme support
5. **Internationalization**: Multi-language support
6. **Analytics**: Dashboard metrics and KPIs
7. **Custom Layouts**: User-defined widget arrangement
8. **Notifications Sound**: Audio alerts for important events

## Troubleshooting

### Dashboard Not Loading
- Verify `DashboardDataService` is provided in root
- Check browser console for errors
- Ensure all component imports are correct

### Styling Issues
- Clear Angular cache: `ng cache clean`
- Verify SCSS compilation
- Check CSS specificity conflicts

### Performance Issues
- Verify OnPush change detection is used
- Check for memory leaks in subscriptions
- Monitor bundled file sizes

## Support & Maintenance

- Code is well-commented for maintainability
- Follows Angular best practices
- Compatible with Angular 21+
- Requires TypeScript 5.0+

---

**Last Updated**: 2024
**Version**: 1.0.0
**Maintainer**: Development Team
