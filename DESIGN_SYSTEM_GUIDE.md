# Employee Directory Portal - Design System & Implementation Guide

## 📋 Overview

This document provides comprehensive guidance for implementing the premium HR SaaS styling system designed for the Employee Directory Management System. The design system follows modern 2026 design principles with glassmorphism, neumorphic cards, micro-animations, and full responsive design.

---

## 🎨 Design Tokens & Color System

### Primary Colors
- **Primary Blue**: `#2563eb` (Main CTA, links)
- **Primary Dark**: `#1e40af` (Hover states)
- **Primary Light**: `#dbeafe` (Backgrounds, light accents)
- **Secondary Purple**: `#7c3aed` (Gradients, accents)

### Semantic Colors
- **Success**: `#10b981` (Active status, confirmations)
- **Warning**: `#f59e0b` (Pending, alerts)
- **Danger**: `#ef4444` (Errors, deletions)

### Neutral Colors
- Gray scale: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900
- Dark mode: Surface `#1e293b`, Background `#0f172a`

### Dark Mode
The system automatically switches to dark mode based on `prefers-color-scheme: dark`
```css
@media (prefers-color-scheme: dark) {
  :root { /* dark color variables */ }
}
```

---

## 📐 Typography System

### Font Stack
```css
--font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Inter'
```

### Scale
- **xs**: 0.75rem (12px) - Labels, hints
- **sm**: 0.875rem (14px) - Secondary text
- **base**: 1rem (16px) - Body text
- **lg**: 1.125rem (18px) - Subheadings
- **xl**: 1.25rem (20px) - Card titles
- **2xl**: 1.5rem (24px) - Section titles
- **3xl**: 1.875rem (30px) - Major headings
- **4xl**: 2.25rem (36px) - Page titles

### Font Weights
- **Regular**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700

---

## 🎭 Layout & Spacing

### Spacing Scale
All measurements in `rem`:
- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **1**: 1rem (16px)
- **1.5**: 1.5rem (24px)
- **2**: 2rem (32px)
- **3**: 3rem (48px)
- **4**: 4rem (64px)

### Border Radius
- **sm**: 0.375rem (6px) - Small elements
- **base**: 0.75rem (12px) - Standard
- **lg**: 1rem (16px) - Cards
- **xl**: 1.5rem (24px) - Large components
- **full**: 9999px - Circles, pills

---

## ✨ Special Effects

### Glassmorphism
```css
--glass-bg: rgba(255, 255, 255, 0.8);
--glass-backdrop: blur(12px);
--glass-border: 1px solid rgba(255, 255, 255, 0.3);
```

### Shadow System
- **xs**: Subtle (hover)
- **sm**: Standard elements
- **md**: Elevated elements
- **lg**: Cards, modals
- **xl**: Modals, dropdown
- **2xl**: Large modals, overlays

### Transitions
- **Fast**: 150ms (micro-interactions)
- **Base**: 250ms (standard animations)
- **Slow**: 400ms (complex animations)

---

## 🚀 Component Styling Guide

### 1. Header/Topbar

**File**: `src/app/shared/topbar/topbar.scss`

**Key Classes**:
- `.topbar` - Sticky header with glass effect
- `.topbar__logo` - Branding
- `.topbar__search-input` - Global search (pill-shaped)
- `.topbar__add-btn` - Add Employee CTA button
- `.topbar__theme-toggle` - Light/Dark mode switcher
- `.topbar__user-menu` - User profile menu

**Features**:
- Sticky positioning with glass backdrop
- Responsive search bar
- Icon-only buttons on mobile
- Smooth dropdown menus

**Usage in Template**:
```html
<div class="topbar">
  <div class="topbar__container">
    <div class="topbar__left">
      <a href="/" class="topbar__logo">
        <svg><!-- logo --></svg>
        <span>HR Portal</span>
      </a>
      <div class="topbar__search">
        <svg class="topbar__search-icon"><!-- search icon --></svg>
        <input type="text" class="topbar__search-input" placeholder="Search employees...">
      </div>
    </div>
    <div class="topbar__right">
      <button class="topbar__add-btn">
        <svg><!-- plus icon --></svg>
        <span>Add Employee</span>
      </button>
      <button class="topbar__theme-toggle" [attr.aria-label]="'Toggle theme'">
        <svg><!-- sun/moon icon --></svg>
      </button>
    </div>
  </div>
</div>
```

---

### 2. Sidebar Navigation

**File**: `src/app/shared/sidebar/sidebar.scss`

**Key Classes**:
- `.sidebar` - Fixed left navigation
- `.sidebar__nav-link` - Navigation items with hover gradient
- `.sidebar__submenu` - Collapsible submenu groups
- `.sidebar__user-card` - Footer user profile

**Features**:
- Fixed positioning (responsive collapse on mobile)
- Active state with gradient background
- Animated submenu expand/collapse
- User profile card in footer
- Custom scrollbar styling

**Mobile Behavior**:
- Slides in from left with overlay
- Full viewport height
- Overlay click closes menu

**Usage in Template**:
```html
<nav class="sidebar">
  <div class="sidebar__header">
    <a href="/" class="sidebar__logo">
      <svg><!-- logo --></svg>
      Portal
    </a>
    <button class="sidebar__close-btn" (click)="closeSidebar()">
      <svg><!-- close icon --></svg>
    </button>
  </div>

  <ul class="sidebar__nav">
    <li class="sidebar__nav-item">
      <a href="/dashboard" class="sidebar__nav-link" routerLinkActive="is-active">
        <svg><!-- dashboard icon --></svg>
        Dashboard
      </a>
    </li>
    <li class="sidebar__nav-item" [class.is-expanded]="isSubmenuOpen">
      <button class="sidebar__nav-link" (click)="toggleSubmenu()">
        <svg><!-- employees icon --></svg>
        Employees
        <span class="sidebar__expand-icon">
          <svg><!-- chevron icon --></svg>
        </span>
      </button>
      <ul class="sidebar__submenu">
        <li><a href="/employees/directory" class="sidebar__submenu-link">Directory</a></li>
        <li><a href="/employees/add" class="sidebar__submenu-link">Add Employee</a></li>
      </ul>
    </li>
  </ul>

  <div class="sidebar__footer">
    <div class="sidebar__user-card">
      <div class="sidebar__user-avatar">JD</div>
      <div class="sidebar__user-info">
        <span class="sidebar__user-name">John Doe</span>
        <span class="sidebar__user-role">Admin</span>
      </div>
      <button class="sidebar__user-menu">
        <svg><!-- menu icon --></svg>
      </button>
    </div>
  </div>
</nav>
```

---

### 3. Employee Directory

**File**: `src/app/employee/employee-directory/employee-directory.scss`

**Key Classes**:
- `.directory__controls` - Filters and search
- `.directory__table` - Responsive table
- `.directory__employee-cell` - Cell with avatar + info
- `.directory__status` - Status badges with animations
- `.directory__cards-grid` - Mobile card view
- `.directory__pagination` - Pagination controls

**Table Features**:
- Hover effects on rows
- Status badges with pulse animation (active)
- Action buttons appear on hover
- Responsive column hiding

**Mobile Card View**:
- Grid layout on desktop → Single column on mobile
- Card header with avatar and status
- Contact info with copy buttons
- Action buttons at bottom

**Usage in Template**:
```html
<div class="directory">
  <div class="directory__controls">
    <div class="directory__search-box">
      <label>Search</label>
      <div class="directory__search-input">
        <svg><!-- search icon --></svg>
        <input type="text" placeholder="Name, ID, or email..." [(ngModel)]="searchQuery">
      </div>
    </div>
    <div class="directory__filter">
      <label>Department</label>
      <select [(ngModel)]="selectedDept">
        <option value="">All Departments</option>
        <option value="eng">Engineering</option>
        <option value="hr">HR</option>
      </select>
    </div>
  </div>

  <!-- Table View -->
  <div class="directory__table-wrapper">
    <table class="directory__table">
      <thead>
        <tr>
          <th>Employee</th>
          <th>Department</th>
          <th>Role</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let emp of employees">
          <td>
            <div class="directory__employee-cell">
              <div class="directory__employee-avatar">{{ emp.initials }}</div>
              <div class="directory__employee-info">
                <span class="directory__employee-name">{{ emp.name }}</span>
                <span class="directory__employee-id">ID: {{ emp.id }}</span>
              </div>
            </div>
          </td>
          <td>{{ emp.department }}</td>
          <td>{{ emp.role }}</td>
          <td>
            <span class="directory__status" [ngClass]="'is-' + emp.status.toLowerCase()">
              {{ emp.status }}
            </span>
          </td>
          <td>
            <div class="directory__actions">
              <button class="directory__action-btn" title="View">
                <svg><!-- view icon --></svg>
              </button>
              <button class="directory__action-btn" title="Edit">
                <svg><!-- edit icon --></svg>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Pagination -->
  <div class="directory__pagination">
    <span class="directory__pagination-info">
      Showing {{ (currentPage - 1) * pageSize + 1 }} to {{ currentPage * pageSize }} of {{ total }}
    </span>
    <div class="directory__pagination-controls">
      <button class="directory__pagination-btn" [disabled]="currentPage === 1" (click)="previousPage()">
        Previous
      </button>
      <button class="directory__pagination-btn" [disabled]="currentPage === totalPages" (click)="nextPage()">
        Next
      </button>
    </div>
  </div>
</div>
```

---

### 4. Add/Edit Employee Modal

**File**: `src/app/admin/add-edit-employee/add-edit-employee.scss`

**Key Classes**:
- `.modal-overlay` - Backdrop with fade animation
- `.modal` - Card with scale animation
- `.form__section` - Grouped form fields
- `.form__upload-dropzone` - Drag-drop file upload
- `.form__error` - Validation error state
- `.form__success` - Validation success state

**Form Features**:
- Organized sections (Personal, Contact, Employment)
- Photo upload with drag-drop
- Real-time validation indicators
- Error/success messages with icons
- Responsive two-column layout

**Validation States**:
```css
.form__group.has-error .form__input {
  border-color: var(--color-danger);
  background-color: rgba(239, 68, 68, 0.05);
}

.form__group.has-success .form__input {
  border-color: var(--color-success);
  background-color: rgba(16, 185, 129, 0.05);
}
```

**Usage in Template**:
```html
<div class="modal-overlay" [class.is-open]="isOpen">
  <div class="modal">
    <div class="modal__header">
      <h2 class="modal__title">{{ isEdit ? 'Edit Employee' : 'Add New Employee' }}</h2>
      <button class="modal__close" (click)="close()" [attr.aria-label]="'Close modal'">
        <svg><!-- close icon --></svg>
      </button>
    </div>

    <div class="modal__body">
      <form [formGroup]="employeeForm" class="form">
        <!-- Photo Upload -->
        <div class="form__upload">
          <label class="form__label">Photo</label>
          <div class="form__upload-preview" *ngIf="photoPreview; else placeholder">
            <img class="form__upload-image" [src]="photoPreview" alt="Preview">
            <button type="button" class="form__upload-remove" (click)="removePhoto()">
              <svg><!-- trash icon --></svg>
            </button>
          </div>
          <ng-template #placeholder>
            <div class="form__upload-preview">
              <span class="form__upload-placeholder">
                {{ getInitials(employeeForm.get('firstName').value) }}
              </span>
            </div>
          </ng-template>

          <div class="form__upload-dropzone" (dragover)="onDragOver($event)" (drop)="onDrop($event)">
            <svg><!-- upload icon --></svg>
            <p class="form__upload-text">
              Drag and drop or <span class="form__upload-highlight">choose file</span>
            </p>
            <input type="file" #fileInput (change)="onFileSelected($event)" accept="image/*">
          </div>
        </div>

        <!-- Personal Info Section -->
        <div class="form__section">
          <h3 class="form__section-title">Personal Information</h3>
          <div class="form__grid">
            <div class="form__group" [class.has-error]="hasError('firstName')" [class.has-success]="hasSuccess('firstName')">
              <label class="form__label">
                First Name
                <span class="form__required">*</span>
              </label>
              <input type="text" class="form__input" formControlName="firstName" placeholder="John">
              <div class="form__error" *ngIf="hasError('firstName')">
                <svg><!-- error icon --></svg>
                {{ getErrorMessage('firstName') }}
              </div>
            </div>
            <div class="form__group">
              <label class="form__label">Last Name</label>
              <input type="text" class="form__input" formControlName="lastName" placeholder="Doe">
            </div>
          </div>
        </div>

        <!-- Contact Section -->
        <div class="form__section">
          <h3 class="form__section-title">Contact Information</h3>
          <div class="form__grid">
            <div class="form__group">
              <label class="form__label">Email</label>
              <input type="email" class="form__input" formControlName="email" placeholder="john@company.com">
            </div>
            <div class="form__group">
              <label class="form__label">Phone</label>
              <input type="tel" class="form__input" formControlName="phone" placeholder="+1 (555) 000-0000">
            </div>
          </div>
        </div>
      </form>
    </div>

    <div class="modal__footer">
      <button class="form__button button--secondary" (click)="close()">Cancel</button>
      <button class="form__button button--primary" (click)="submit()" [class.button--loading]="isSubmitting">
        {{ isSubmitting ? '' : (isEdit ? 'Update' : 'Add') }} Employee
      </button>
    </div>
  </div>
</div>
```

---

### 5. Employee Profile Card

**File**: `src/app/employee/employee-profile/employee-profile.scss`

**Key Classes**:
- `.profile__header` - Header with background gradient
- `.profile__avatar` - Large circular avatar
- `.profile__info-grid` - Two-column info layout
- `.profile__card` - Content sections with glass effect
- `.profile__timeline` - Activity/work history timeline
- `.profile__skills` - Skill badges

**Features**:
- Full-width header with diagonal gradient background
- Large avatar with fallback initials
- Multiple info sections
- Timeline with different event types
- Statistics cards
- Edit mode with inline inputs

**Usage in Template**:
```html
<div class="profile">
  <div class="profile__header">
    <div class="profile__header-content">
      <div class="profile__avatar">
        <img *ngIf="employee.photo" [src]="employee.photo" [alt]="employee.name">
        <span *ngIf="!employee.photo">{{ employee.initials }}</span>
      </div>
      <div class="profile__header-info">
        <h1 class="profile__name">{{ employee.name }}</h1>
        <p class="profile__role">{{ employee.role }}</p>
        <div class="profile__meta">
          <span class="profile__meta-item">
            <svg><!-- dept icon --></svg>
            {{ employee.department }}
          </span>
          <span class="profile__meta-item">
            <svg><!-- location icon --></svg>
            {{ employee.location }}
          </span>
          <span class="profile__status-badge" [ngClass]="'is-' + employee.status.toLowerCase()">
            {{ employee.status }}
          </span>
        </div>
        <div class="profile__actions">
          <button class="profile__action-btn primary">
            <svg><!-- edit icon --></svg>
            <span>Edit</span>
          </button>
          <button class="profile__action-btn secondary">
            <svg><!-- message icon --></svg>
            <span>Message</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Contact Info Card -->
  <div class="profile__card">
    <h3 class="profile__card-title">Contact Information</h3>
    <div class="profile__info-grid">
      <div class="profile__info-item">
        <span class="profile__info-label">Email</span>
        <a href="mailto:{{ employee.email }}" class="profile__info-value">
          {{ employee.email }}
        </a>
      </div>
      <div class="profile__info-item">
        <span class="profile__info-label">Phone</span>
        <a href="tel:{{ employee.phone }}" class="profile__info-value">
          {{ employee.phone }}
        </a>
      </div>
    </div>
  </div>

  <!-- Timeline Card -->
  <div class="profile__card">
    <h3 class="profile__card-title">Work History</h3>
    <div class="profile__timeline">
      <div class="profile__timeline-item" *ngFor="let item of employee.workHistory" [ngClass]="'is-' + item.status">
        <span class="profile__timeline-date">{{ item.date }}</span>
        <div class="profile__timeline-content">
          <h4 class="profile__timeline-title">{{ item.title }}</h4>
          <p class="profile__timeline-description">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

### 6. Admin Dashboard

**File**: `src/app/admmin/admin-dashboard/admin-dashboard.scss`

**Key Classes**:
- `.dashboard__kpi-grid` - Key metrics cards
- `.dashboard__kpi-card` - Animated metric card
- `.dashboard__charts-grid` - Chart layout
- `.dashboard__chart-bar` - Bar chart styling
- `.dashboard__activity-item` - Timeline activity

**Features**:
- Responsive KPI cards with icons and trends
- Chart visualization with hover states
- Activity feed with timestamps
- Smooth animations and transitions

**Responsive Behavior**:
- Desktop: 4-column KPI grid
- Tablet: 2-column grid
- Mobile: Single column

**Usage in Template**:
```html
<div class="dashboard">
  <div class="dashboard__header">
    <h1 class="dashboard__title">Dashboard</h1>
    <span class="dashboard__date-range">
      <svg><!-- calendar icon --></svg>
      {{ dateRange }}
    </span>
  </div>

  <!-- KPI Cards -->
  <div class="dashboard__kpi-grid">
    <div class="dashboard__kpi-card">
      <div class="dashboard__kpi-content">
        <div class="dashboard__kpi-info">
          <span class="dashboard__kpi-label">Total Employees</span>
          <span class="dashboard__kpi-value">{{ totalEmployees }}</span>
          <span class="dashboard__kpi-change positive">
            <svg><!-- up icon --></svg>
            +5% from last month
          </span>
        </div>
        <div class="dashboard__kpi-icon primary">👥</div>
      </div>
    </div>

    <div class="dashboard__kpi-card">
      <div class="dashboard__kpi-content">
        <div class="dashboard__kpi-info">
          <span class="dashboard__kpi-label">On Leave Today</span>
          <span class="dashboard__kpi-value">{{ onLeaveToday }}</span>
          <span class="dashboard__kpi-change neutral">
            No change
          </span>
        </div>
        <div class="dashboard__kpi-icon warning">📅</div>
      </div>
    </div>

    <div class="dashboard__kpi-card">
      <div class="dashboard__kpi-content">
        <div class="dashboard__kpi-info">
          <span class="dashboard__kpi-label">New Hires</span>
          <span class="dashboard__kpi-value">{{ newHires }}</span>
          <span class="dashboard__kpi-change positive">
            <svg><!-- up icon --></svg>
            +12% YoY
          </span>
        </div>
        <div class="dashboard__kpi-icon success">✨</div>
      </div>
    </div>
  </div>

  <!-- Charts Section -->
  <div class="dashboard__charts-grid">
    <div class="dashboard__chart-card">
      <div class="dashboard__chart-header">
        <h3 class="dashboard__chart-title">Department Distribution</h3>
        <div class="dashboard__chart-menu">
          <button class="is-active">This Month</button>
          <button>Last Month</button>
          <button>This Year</button>
        </div>
      </div>
      <div class="dashboard__chart-container">
        <div class="dashboard__chart-bar" *ngFor="let dept of departments">
          <div class="bar" [style.height.%]="dept.percentage" [attr.data-value]="dept.count"></div>
          <span class="label">{{ dept.name }}</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Activity Feed -->
  <div class="dashboard__activity-card">
    <h3 class="dashboard__activity-title">Recent Activity</h3>
    <div class="dashboard__activity-list">
      <div class="dashboard__activity-item" *ngFor="let activity of activities" [ngClass]="'is-' + activity.type">
        <div class="dashboard__activity-avatar">
          {{ activity.user.initials }}
        </div>
        <div class="dashboard__activity-content">
          <p class="dashboard__activity-message">
            <strong>{{ activity.user.name }}</strong> {{ activity.message }}
          </p>
          <span class="dashboard__activity-time">{{ activity.timestamp }}</span>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## 🔧 Implementation Best Practices

### 1. Angular Integration

**Update Component TypeScript**:
```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-directory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-directory.html',
  styleUrls: ['./employee-directory.scss']
})
export class EmployeeDirectoryComponent {
  // Component logic
}
```

### 2. CSS Custom Properties Override

Override theme colors per component:
```scss
.custom-theme {
  --color-primary: #7c3aed;
  --color-primary-dark: #6d28d9;
}
```

### 3. ngClass for Dynamic Styling

Apply dynamic classes based on data:
```html
<span class="badge" [ngClass]="'badge--' + status.toLowerCase()">
  {{ status }}
</span>

<!-- Status mapping -->
<!-- 'badge--active' for Active -->
<!-- 'badge--pending' for Pending -->
<!-- 'badge--inactive' for Inactive -->
```

### 4. Angular Form States

```typescript
// In component.ts
hasError(fieldName: string): boolean {
  const field = this.form.get(fieldName);
  return field && field.invalid && field.touched;
}

hasSuccess(fieldName: string): boolean {
  const field = this.form.get(fieldName);
  return field && field.valid && field.touched && field.dirty;
}

getErrorMessage(fieldName: string): string {
  const field = this.form.get(fieldName);
  if (field?.hasError('required')) return 'This field is required';
  if (field?.hasError('email')) return 'Invalid email format';
  return 'Invalid input';
}
```

```html
<!-- In template -->
<div class="form__group" 
     [class.has-error]="hasError('email')"
     [class.has-success]="hasSuccess('email')">
  <label class="form__label">Email</label>
  <input type="email" 
         class="form__input" 
         formControlName="email">
  <div class="form__error" *ngIf="hasError('email')">
    <svg><!-- error icon --></svg>
    {{ getErrorMessage('email') }}
  </div>
  <div class="form__success" *ngIf="hasSuccess('email')">
    <svg><!-- check icon --></svg>
    Looks good!
  </div>
</div>
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile-first approach */
/* Default: < 640px (mobile) */

/* Tablet: 640px - 768px */
@media (min-width: 640px) { }

/* Tablet Large: 768px - 1024px */
@media (max-width: 768px) { }

/* Desktop: 1024px - 1280px */
@media (min-width: 1024px) { }

/* Desktop Large: 1280px+ */
@media (min-width: 1280px) { }
```

### SCSS Mixin Usage:
```scss
@include respond-to(md) {
  // Tablet styles
}

@include respond-to(lg) {
  // Desktop styles
}

@include respond-to(mobile-only) {
  // Mobile exclusive
}
```

---

## 🎬 Animation Guidelines

### Micro-animations
- **Hover**: Use `--transition-fast` (150ms)
- **State changes**: Use `--transition-base` (250ms)
- **Page transitions**: Use `--transition-slow` (400ms)

### Utility Animations
- `fadeIn` - Fade in effect
- `slideInUp` - Slide up from bottom
- `slideInDown` - Slide down from top
- `scaleIn` - Scale and fade in
- `pulse` - Pulsing effect (status indicators)
- `shimmer` - Loading skeleton effect

### Example Usage:
```scss
.element {
  animation: slideInUp var(--transition-base);
}

.status.is-active::before {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

---

## ♿ Accessibility Features

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Focus rings visible on `:focus-visible`
- Tab order follows DOM structure

### Screen Readers
- Use `.sr-only` class for screen reader-only text
- Proper `aria-label` attributes on icon buttons
- Semantic HTML structure

### Color Contrast
- All text meets WCAG AA standards (4.5:1 minimum)
- Icons complemented with text labels
- Status indicated by color + icon/text

### Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 🌓 Dark Mode Implementation

The system automatically adapts to system preferences via:
```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #0f172a;
    --color-surface: #1e293b;
    --color-text: #f1f5f9;
    /* ... other dark variables ... */
  }
}
```

To force dark mode in a component:
```html
<div class="dark-mode">
  <!-- Content -->
</div>
```

---

## 🔄 Form Validation Patterns

### Real-time Validation Display
```html
<div class="form__group" 
     [class.has-error]="field.invalid && field.touched"
     [class.has-success]="field.valid && field.touched">
  <input formControlName="fieldName">
  <div class="form__error" *ngIf="field.invalid && field.touched">
    Error message
  </div>
  <div class="form__success" *ngIf="field.valid && field.touched">
    Success message
  </div>
</div>
```

### Required Field Indicator
```html
<label class="form__label">
  Field Name
  <span class="form__required" title="Required field">*</span>
</label>
```

---

## 📊 Data Display Patterns

### Status Badges
```html
<!-- Use the appropriate modifier class -->
<span class="badge badge--success">Active</span>
<span class="badge badge--warning">Pending</span>
<span class="badge badge--danger">Inactive</span>
<span class="badge badge--primary">Default</span>
```

### Buttons
```html
<!-- Primary - Main actions -->
<button class="btn btn--primary">Save</button>

<!-- Secondary - Alternative actions -->
<button class="btn btn--secondary">Cancel</button>

<!-- Danger - Destructive actions -->
<button class="btn btn--danger">Delete</button>

<!-- Ghost - Minimal style -->
<button class="btn btn--ghost">Learn More</button>

<!-- Sizes -->
<button class="btn btn--sm">Small</button>
<button class="btn btn--lg">Large</button>

<!-- States -->
<button class="btn btn--loading">Loading...</button>
<button class="btn" disabled>Disabled</button>
```

---

## 🚀 Performance Tips

1. **Lazy Load Images**:
   ```html
   <img loading="lazy" [src]="employeePhoto" [alt]="employeeName">
   ```

2. **Use CSS Classes Over Inline Styles**:
   ```html
   <!-- Bad -->
   <div [style]="getStyles()"></div>

   <!-- Good -->
   <div [ngClass]="'status--' + status"></div>
   ```

3. **Optimize Animations**:
   - Use `transform` and `opacity` for smooth animations
   - Avoid animating `width` or `height`
   - Reduce animation duration on mobile devices

4. **Responsive Images**:
   ```html
   <img [src]="imageUrl" 
        [srcset]="imageSrcSet"
        sizes="(max-width: 768px) 100vw, 50vw"
        alt="Description">
   ```

---

## 📝 CSS File Structure

```
src/
├── styles.css                          # Global styles, design tokens
├── styles.scss                         # SCSS mixins and utilities
├── app/
│   ├── shared/
│   │   ├── topbar/
│   │   │   ├── topbar.html
│   │   │   ├── topbar.ts
│   │   │   └── topbar.scss            # Topbar component styles
│   │   ├── sidebar/
│   │   │   └── sidebar.scss           # Sidebar component styles
│   ├── employee/
│   │   ├── employee-directory/
│   │   │   └── employee-directory.scss
│   │   └── employee-profile/
│   │       └── employee-profile.scss
│   └── admin/
│       └── add-edit-employee/
│           └── add-edit-employee.scss
└── public/                             # Static assets
```

---

## 🎯 Next Steps

1. **Import Global Styles**: Add `styles.css` to `angular.json`
2. **Update Component Selectors**: Ensure they match BEM naming convention
3. **Test Responsiveness**: Check all breakpoints
4. **Test Dark Mode**: Use browser dev tools to enable `prefers-color-scheme: dark`
5. **Accessibility Audit**: Run WCAG compliance checks
6. **Performance Testing**: Lighthouse audit for CSS coverage

---

## 📚 Additional Resources

- [Google Material Design](https://material.io)
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [Angular Styling Guide](https://angular.io/guide/component-styles)
- [BEM Naming Convention](http://getbem.com/)

---

**Last Updated**: February 2, 2026  
**Design System Version**: 1.0  
**Angular Version**: 21.1.0
