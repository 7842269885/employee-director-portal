import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardHeaderComponent } from '../../components/dashboard-header/dashboard-header';
import { DashboardSidebarComponent } from '../../components/dashboard-sidebar/dashboard-sidebar';
import { HolidayCalendarCardComponent } from '../../components/holiday-calendar-card/holiday-calendar-card';
import { TaskProgressCardComponent } from '../../components/task-progress-card/task-progress-card';
import { ApprovalsCardComponent } from '../../components/approvals-card/approvals-card';
import { NotificationsPanelComponent } from '../../components/notifications-panel/notifications-panel';
import { AnnouncementsPanelComponent } from '../../components/announcements-panel/announcements-panel';
import { DashboardDataService } from '../../../../shared/services/dashboard-data.service';
import { signal } from '@angular/core';

/**
 * Main Dashboard Home Component
 * 
 * This is the primary container component for the Employee Management Portal home dashboard.
 * It orchestrates the layout and integrates all dashboard sub-components including:
 * - Header with user info and notifications
 * - Sidebar navigation
 * - Multiple dashboard cards/panels in a 2-column layout
 * 
 * State Management:
 * - Uses Angular Signals for reactive state
 * - Injects DashboardDataService for data provisioning
 * - OnPush change detection for optimal performance
 * 
 * Layout Structure:
 * - Fixed header at top (z-index: 1000)
 * - Collapsible sidebar on left
 * - Main content area with grid layout
 * - Left column: 3 sections (holidays, progress, approvals)
 * - Right column: 2 sections (notifications, announcements)
 */
@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [
    CommonModule,
    DashboardHeaderComponent,
    DashboardSidebarComponent,
    HolidayCalendarCardComponent,
    TaskProgressCardComponent,
    ApprovalsCardComponent,
    NotificationsPanelComponent,
    AnnouncementsPanelComponent,
  ] as const,
  templateUrl: './dashboard-home.html',
  styleUrl: './dashboard-home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardHomeComponent implements OnInit {
  // Inject the dashboard data service
  private dashboardDataService = inject(DashboardDataService);

  // Signal for sidebar collapsed state
  sidebarCollapsed = signal(false);

  ngOnInit(): void {
    // Load dashboard data when component initializes
    // This populates the dashboard signal in the service
    this.dashboardDataService.getDashboardData();
  }

  /**
   * Toggles the sidebar collapsed/expanded state
   * This method is called from the header when the collapse button is clicked
   */
  toggleSidebar(): void {
    this.sidebarCollapsed.update(collapsed => !collapsed);
  }
}
