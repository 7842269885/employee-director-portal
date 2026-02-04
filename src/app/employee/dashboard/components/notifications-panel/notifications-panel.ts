import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardDataService } from '../../../../shared/services/dashboard-data.service';
import { Notification } from '../../../../shared/models/dashboard.models';

/**
 * Notifications Panel Component
 * 
 * Displays real-time notifications and alerts for the user.
 * Features:
 * - Scrollable notification list
 * - Unread notification indicators
 * - Type-based icons and colors
 * - Mark as read functionality
 * - Notification timestamp display
 * 
 * Data Source: dashboardDataService.getDashboardData() signal
 */
@Component({
  selector: 'app-notifications-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications-panel.html',
  styleUrl: './notifications-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NotificationsPanelComponent {
  private dashboardDataService = inject(DashboardDataService);

  // Get dashboard data from service
  dashboardData = this.dashboardDataService.getDashboardData();

  // Computed: Unread notifications count
  unreadCount = computed(() => {
    return this.dashboardData()?.notifications?.filter((n: Notification) => !n.isRead).length || 0;
  });

  // Computed: Sorted notifications (unread first, newest first)
  sortedNotifications = computed(() => {
    const notifications = [...(this.dashboardData()?.notifications || [])];
    return notifications.sort((a, b) => {
      // Unread first
      if (!a.isRead && b.isRead) return -1;
      if (a.isRead && !b.isRead) return 1;
      // Then by date (newest first)
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  });

  /**
   * Get icon for notification type
   */
  getTypeIcon(notification: Notification): string {
    if (notification.priority === 'high') return '⚠️';
    if (notification.senderRole === 'manager') return '⏰';
    if (notification.senderRole === 'hr') return '✓';
    if (notification.senderRole === 'system') return '📢';
    return '💬';
  }

  /**
   * Get color class for notification type
   */
  getTypeClass(notification: Notification): string {
    if (notification.priority === 'high') return 'type-alert';
    if (notification.senderRole === 'manager') return 'type-deadline';
    if (notification.senderRole === 'hr') return 'type-approval';
    if (notification.senderRole === 'system') return 'type-update';
    return 'type-message';
  }

  getTypeLabel(notification: Notification): string {
    if (notification.priority === 'high') return 'Alert';
    if (notification.senderRole === 'manager') return 'Deadline';
    if (notification.senderRole === 'hr') return 'Approval';
    if (notification.senderRole === 'system') return 'Update';
    return 'Message';
  }

  /**
   * Handle marking notification as read
   */
  markAsRead(notification: Notification): void {
    if (!notification.isRead) {
      this.dashboardDataService.markNotificationAsRead(notification.id);
    }
  }

  /**
   * Format timestamp as relative time
   */
  getRelativeTime(date: string | Date): string {
    const notificationDate = new Date(date);
    const now = new Date();
    const diffMs = now.getTime() - notificationDate.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return notificationDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  }
}
