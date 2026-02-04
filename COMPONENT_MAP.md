/**
 * COMPONENT MAP & VISUAL GUIDE
 * Employee Management Portal Dashboard
 */

# 📍 Component Map & Visual Guide

## Visual Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│                         DASHBOARD HEADER                            │
│  [Logo]  [Portal Title]  [Search Box]  [🔔]  [💬]  [👤 Profile ▾] │
├──────────┬──────────────────────────────────────────────────────────┤
│          │                                                           │
│  SIDEBAR │                  MAIN CONTENT AREA                       │
│  (Fixed) │                                                           │
│          │  ┌───────────────────────┬───────────────────────────┐  │
│  [Home]  │  │   LEFT COLUMN        │   RIGHT COLUMN           │  │
│  [👥 Dir]│  │                       │                           │  │
│  [⏱️ Att]│  │ ┌─────────────────┐  │  ┌─────────────────────┐ │  │
│  [🏖️ Lea]│  │ │ Holiday         │  │  │ Notifications       │ │  │
│  [📊 Prog]│  │ │ Calendar        │  │  │ Panel               │ │  │
│  [✓ Task]│  │ │                 │  │  │ - Message 1 [New]  │ │  │
│  [📧 Notif]  │ │ [Calendar Grid] │  │  │ - Message 2        │ │  │
│  [📄 Rep]│  │ │                 │  │  │ - Message 3        │ │  │
│  [👤 Prof]   │ │ [Holidays List] │  │  └─────────────────────┘ │  │
│  [⚙️ Set]│  │ └─────────────────┘  │                           │  │
│          │  │                       │  ┌─────────────────────┐ │  │
│ [?Help] │  │ ┌─────────────────┐  │  │ Announcements       │ │  │
│         │  │ │ Work Progress   │  │  │ Panel               │ │  │
│         │  │ │                 │  │  │ - Notice 1 [High]  │ │  │
│         │  │ │ Progress: 68%   │  │  │ - Notice 2         │ │  │
│         │  │ │ [Progress Bar]  │  │  │ - Notice 3 [Low]   │ │  │
│         │  │ │                 │  │  └─────────────────────┘ │  │
│         │  │ │ [Task Details]  │  │                           │  │
│         │  │ └─────────────────┘  │                           │  │
│         │  │                       │                           │  │
│         │  │ ┌─────────────────┐  │                           │  │
│         │  │ │ Pending         │  │                           │  │
│         │  │ │ Approvals       │  │                           │  │
│         │  │ │ (4 pending)     │  │                           │  │
│         │  │ │                 │  │                           │  │
│         │  │ │ [Approval List] │  │                           │  │
│         │  │ │ [Approve/Reject]   │                           │  │
│         │  │ └─────────────────┘  │                           │  │
│         │  └───────────────────────┴───────────────────────────┘  │
│         │                                                           │
└─────────┴──────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
DashboardHomeComponent (Main Container)
│
├── DashboardHeaderComponent
│   ├── Logo & Title
│   ├── Search Box
│   ├── Notification Dropdown
│   └── User Profile Dropdown
│
├── DashboardSidebarComponent
│   ├── Sidebar Header (with collapse button)
│   ├── Navigation Menu (10 items)
│   │   ├── Home
│   │   ├── Employee Directory
│   │   ├── Attendance
│   │   ├── Leave
│   │   ├── Work Progress
│   │   ├── Assignments
│   │   ├── Notifications
│   │   ├── Reports
│   │   ├── My Profile
│   │   └── Settings
│   └── Footer (Help button)
│
└── Main Content Area
    ├── Left Column
    │   ├── HolidayCalendarCardComponent
    │   │   ├── Calendar Header (month nav)
    │   │   ├── Calendar Grid (7x6)
    │   │   ├── Legend
    │   │   └── Upcoming Holidays List
    │   │
    │   ├── TaskProgressCardComponent
    │   │   ├── Overall Progress Bar
    │   │   ├── Status Breakdown
    │   │   │   ├── Completed Progress
    │   │   │   ├── In-Progress Progress
    │   │   │   └── Pending Progress
    │   │   └── Task Details List
    │   │
    │   └── ApprovalsCardComponent
    │       ├── Header with count
    │       └── Approval Items List
    │           ├── Type Icon
    │           ├── Details
    │           ├── Status Badge
    │           ├── Priority Badge
    │           └── Action Buttons
    │
    └── Right Column
        ├── NotificationsPanelComponent
        │   ├── Header with unread count
        │   └── Notifications List
        │       ├── Type Icon
        │       ├── Message
        │       ├── Timestamp
        │       ├── Type Badge
        │       └── Unread Indicator
        │
        └── AnnouncementsPanelComponent
            ├── Header with count
            └── Announcements List
                ├── Type Icon
                ├── Title
                ├── Description
                ├── Priority Badge
                ├── Date
                ├── Department
                └── Download Button (if attachment)
```

---

## File Navigation Map

```
📁 Dashboard Project Structure

src/
├── app/
│   ├── employee/
│   │   └── dashboard/
│   │       │
│   │       ├── pages/
│   │       │   └── dashboard-home/
│   │       │       ├── dashboard-home.ts           ← Main component
│   │       │       ├── dashboard-home.html         ← Layout template
│   │       │       └── dashboard-home.scss         ← Grid & layout styles
│   │       │
│   │       └── components/
│   │           ├── dashboard-header/
│   │           │   ├── dashboard-header.ts         ← Header logic
│   │           │   ├── dashboard-header.html       ← Header markup
│   │           │   └── dashboard-header.scss       ← Header styles
│   │           │
│   │           ├── dashboard-sidebar/
│   │           │   ├── dashboard-sidebar.ts        ← Sidebar logic
│   │           │   ├── dashboard-sidebar.html      ← Sidebar markup
│   │           │   └── dashboard-sidebar.scss      ← Sidebar styles
│   │           │
│   │           ├── holiday-calendar-card/
│   │           │   ├── holiday-calendar-card.ts    ← Calendar logic
│   │           │   ├── holiday-calendar-card.html  ← Calendar markup
│   │           │   └── holiday-calendar-card.scss  ← Calendar styles
│   │           │
│   │           ├── task-progress-card/
│   │           │   ├── task-progress-card.ts       ← Progress logic
│   │           │   ├── task-progress-card.html     ← Progress markup
│   │           │   └── task-progress-card.scss     ← Progress styles
│   │           │
│   │           ├── approvals-card/
│   │           │   ├── approvals-card.ts           ← Approvals logic
│   │           │   ├── approvals-card.html         ← Approvals markup
│   │           │   └── approvals-card.scss         ← Approvals styles
│   │           │
│   │           ├── notifications-panel/
│   │           │   ├── notifications-panel.ts      ← Notifications logic
│   │           │   ├── notifications-panel.html    ← Notifications markup
│   │           │   └── notifications-panel.scss    ← Notifications styles
│   │           │
│   │           └── announcements-panel/
│   │               ├── announcements-panel.ts      ← Announcements logic
│   │               ├── announcements-panel.html    ← Announcements markup
│   │               └── announcements-panel.scss    ← Announcements styles
│   │
│   └── shared/
│       ├── models/
│       │   └── dashboard.models.ts                 ← Type definitions
│       │
│       └── services/
│           └── dashboard-data.service.ts           ← Data service
│
└── styles/                                          ← (Optional) Global styles

📄 Documentation Files
├── DASHBOARD_DOCUMENTATION.md                      ← Complete API reference
├── DASHBOARD_IMPLEMENTATION_SUMMARY.md             ← Delivery details
└── QUICK_START_GUIDE.md                            ← Quick reference
```

---

## Component Interaction Flow

```
User Action → Component Event → Service Update → Signal Change → Template Re-render

Example 1: Approve Request
┌──────────────────────────────────────────────────────────────────┐
│ 1. User clicks "Approve" button                                  │
│    └─ ApprovalsCardComponent.approveRequest()                   │
│       └─ DashboardDataService.approveRequest(id)                │
│          └─ dashboardData signal updated                        │
│             └─ Template detects change                          │
│                └─ UI updates automatically                      │
└──────────────────────────────────────────────────────────────────┘

Example 2: Mark Notification as Read
┌──────────────────────────────────────────────────────────────────┐
│ 1. User clicks notification item                                 │
│    └─ NotificationsPanelComponent.markAsRead()                  │
│       └─ DashboardDataService.markNotificationAsRead(id)        │
│          └─ Notification.read = true                            │
│             └─ unreadCount signal computed                      │
│                └─ Badge and styling updated                     │
└──────────────────────────────────────────────────────────────────┘

Example 3: Navigate Month
┌──────────────────────────────────────────────────────────────────┐
│ 1. User clicks "Next Month" button                              │
│    └─ HolidayCalendarCardComponent.nextMonth()                  │
│       └─ currentMonth variable updated                          │
│          └─ calendarDays computed signal re-calculated          │
│             └─ Template re-renders with new month              │
│                └─ Holidays highlighting updates                │
└──────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│           DashboardDataService (singleton)                  │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │ dashboardData: WritableSignal<DashboardData | null>  │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  Mock Data:                                                 │
│  ├── 1 User (John Anderson)                               │
│  ├── 7 Holidays                                            │
│  ├── 3 Calendar Events                                     │
│  ├── 4 Task Progress Items                                 │
│  ├── 4 Approval Requests                                  │
│  ├── 4 Notifications                                       │
│  └── 3 Announcements                                       │
│                                                             │
│  Methods:                                                   │
│  ├── getDashboardData()                                    │
│  ├── approveRequest(id)                                   │
│  ├── rejectRequest(id)                                    │
│  └── markNotificationAsRead(id)                           │
└─────────────────────────────────────────────────────────────┘
         ↓ injected into ↓
┌──────────────────────────────────────────┐
│  Dashboard Components (8 total)          │
│                                          │
│  ├─ DashboardHomeComponent               │
│  ├─ DashboardHeaderComponent             │
│  ├─ DashboardSidebarComponent            │
│  ├─ HolidayCalendarCardComponent         │
│  ├─ TaskProgressCardComponent            │
│  ├─ ApprovalsCardComponent               │
│  ├─ NotificationsPanelComponent          │
│  └─ AnnouncementsPanelComponent          │
│                                          │
│  Each component:                         │
│  - Gets service via inject()             │
│  - Accesses dashboardData signal         │
│  - Creates computed signals              │
│  - Updates on signal changes             │
│  - Renders template with modern syntax   │
└──────────────────────────────────────────┘
         ↓ renders ↓
┌──────────────────────────────────────────┐
│     User Interface (Browser DOM)         │
│                                          │
│  Header + Sidebar + Main Content         │
│  (Fully interactive & responsive)        │
└──────────────────────────────────────────┘
```

---

## State Management & Signals

```
DashboardHomeComponent:
├── sidebarCollapsed: WritableSignal<boolean>
│   └─ updated by toggleSidebar()
│
DashboardHeaderComponent:
├── showUserMenu: WritableSignal<boolean>
└── showNotificationDropdown: WritableSignal<boolean>

DashboardSidebarComponent:
├── isCollapsed: WritableSignal<boolean>
└── expandedMenus: WritableSignal<Set<string>>

HolidayCalendarCardComponent:
├── calendarDays: computed() → Signal<(number | null)[]>
└── holidaysByDay: computed() → Signal<Map<number, Holiday[]>>

TaskProgressCardComponent:
├── totalTasks: computed() → Signal<number>
├── completedTasks: computed() → Signal<number>
├── pendingTasks: computed() → Signal<number>
├── inProgressTasks: computed() → Signal<number>
├── completionPercentage: computed() → Signal<number>
└── sortedTasks: computed() → Signal<TaskProgress[]>

NotificationsPanelComponent:
├── unreadCount: computed() → Signal<number>
└── sortedNotifications: computed() → Signal<Notification[]>

AnnouncementsPanelComponent:
└── sortedAnnouncements: computed() → Signal<Announcement[]>
```

---

## Styling Layer Map

```
Base Level: dashboard-home.scss
├── Main container layout
├── 2-column grid system
├── Responsive breakpoints
└── Global card animations

Component Level:
├── dashboard-header.scss
│   └── Header styling, dropdowns, avatars
├── dashboard-sidebar.scss
│   └── Sidebar, menu items, collapse animation
├── holiday-calendar-card.scss
│   └── Calendar grid, day cells, highlighting
├── task-progress-card.scss
│   └── Progress bars, status indicators
├── approvals-card.scss
│   └── Approval items, action buttons
├── notifications-panel.scss
│   └── Notification items, badges, animations
└── announcements-panel.scss
    └── Announcement items, attachments

Design Tokens (used across all):
├── Color variables ($primary-dark, $success, etc.)
├── Spacing scale ($spacing-xs to $spacing-2xl)
├── Border radius ($rounded to $rounded-full)
├── Typography (font sizes, weights)
└── Shadows (shadow-xs to shadow-lg)
```

---

## Testing Entry Points

```
Unit Tests (test each component):
├── DashboardHomeComponent.spec.ts
│   └─ Test: Component initialization
│   └─ Test: Sidebar toggle functionality
│
├── DashboardHeaderComponent.spec.ts
│   └─ Test: Dropdown toggles
│   └─ Test: Logout action
│
├── HolidayCalendarCardComponent.spec.ts
│   └─ Test: Calendar days calculation
│   └─ Test: Holiday highlighting
│   └─ Test: Month navigation
│
├── TaskProgressCardComponent.spec.ts
│   └─ Test: Completion percentage
│   └─ Test: Status counts
│   └─ Test: Task sorting
│
├── ApprovalsCardComponent.spec.ts
│   └─ Test: Approve/reject methods
│   └─ Test: Service integration
│
├── NotificationsPanelComponent.spec.ts
│   └─ Test: Unread count
│   └─ Test: Mark as read
│
└── DashboardDataService.spec.ts
    └─ Test: Signal updates
    └─ Test: Mock data structure
    └─ Test: Service methods
```

---

## Quick Reference: File-to-Feature Map

| Feature | File | Component |
|---------|------|-----------|
| Calendar Display | holiday-calendar-card.html | HolidayCalendarCardComponent |
| Holiday Highlighting | holiday-calendar-card.scss | HolidayCalendarCardComponent |
| Month Navigation | holiday-calendar-card.ts | HolidayCalendarCardComponent |
| Progress Bars | task-progress-card.scss | TaskProgressCardComponent |
| Task Status | task-progress-card.ts | TaskProgressCardComponent |
| Approve/Reject | approvals-card.ts | ApprovalsCardComponent |
| Approval Buttons | approvals-card.html | ApprovalsCardComponent |
| Notifications List | notifications-panel.html | NotificationsPanelComponent |
| Unread Badges | notifications-panel.scss | NotificationsPanelComponent |
| Announcements List | announcements-panel.html | AnnouncementsPanelComponent |
| Downloads | announcements-panel.ts | AnnouncementsPanelComponent |
| Sidebar Menu | dashboard-sidebar.html | DashboardSidebarComponent |
| Collapse Animation | dashboard-sidebar.scss | DashboardSidebarComponent |
| Header Layout | dashboard-header.html | DashboardHeaderComponent |
| Dropdowns | dashboard-header.ts | DashboardHeaderComponent |
| 2-Column Grid | dashboard-home.scss | DashboardHomeComponent |
| Responsive Design | dashboard-home.scss | DashboardHomeComponent |

---

## Import Path Quick Reference

```typescript
// Models
import { DashboardData, Holiday, Approval } from '@shared/models/dashboard.models';

// Service
import { DashboardDataService } from '@shared/services/dashboard-data.service';

// Components
import { DashboardHomeComponent } from '@dashboard/pages/dashboard-home/dashboard-home';
import { DashboardHeaderComponent } from '@dashboard/components/dashboard-header/dashboard-header';
import { DashboardSidebarComponent } from '@dashboard/components/dashboard-sidebar/dashboard-sidebar';
import { HolidayCalendarCardComponent } from '@dashboard/components/holiday-calendar-card/holiday-calendar-card';
import { TaskProgressCardComponent } from '@dashboard/components/task-progress-card/task-progress-card';
import { ApprovalsCardComponent } from '@dashboard/components/approvals-card/approvals-card';
import { NotificationsPanelComponent } from '@dashboard/components/notifications-panel/notifications-panel';
import { AnnouncementsPanelComponent } from '@dashboard/components/announcements-panel/announcements-panel';
```

---

**Use this map to quickly navigate and understand the dashboard architecture!**

Version 1.0 | Status: Complete | Maintained: 2024
