import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardDataService } from '../../../../shared/services/dashboard-data.service';
import { Announcement } from '../../../../shared/models/dashboard.models';

/**
 * Announcements Panel Component
 * 
 * Displays important organizational announcements and circulars.
 * Features:
 * - List of announcements with timestamps
 * - Priority indicators
 * - Downloadable attachments support
 * - Scrollable content area
 * - Type-based icons
 * 
 * Data Source: dashboardDataService.getDashboardData() signal
 */
@Component({
  selector: 'app-announcements-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './announcements-panel.html',
  styleUrl: './announcements-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnnouncementsPanelComponent {
  private dashboardDataService = inject(DashboardDataService);

  // Get dashboard data from service
  dashboardData = this.dashboardDataService.getDashboardData();

  // Computed: Sort announcements by date (newest first)
  sortedAnnouncements = computed(() => {
    const announcements = [...(this.dashboardData()?.announcements || [])];
    return announcements.sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  });

  /**
   * Get icon for announcement type
   */
  getTypeIcon(type: string): string {
    switch (type) {
      case 'policy':
        return '📋';
      case 'event':
        return '📅';
      case 'maintenance':
        return '🔧';
      case 'holiday':
        return '🎉';
      case 'safety':
        return '🛡️';
      default:
        return '📢';
    }
  }

  /**
   * Get color class for announcement type
   */
  getTypeClass(type: string): string {
    switch (type) {
      case 'policy':
        return 'type-policy';
      case 'event':
        return 'type-event';
      case 'maintenance':
        return 'type-maintenance';
      case 'holiday':
        return 'type-holiday';
      case 'safety':
        return 'type-safety';
      default:
        return 'type-default';
    }
  }

  /**
   * Get priority color
   */
  getPriorityClass(priority: string): string {
    switch (priority) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return 'priority-low';
    }
  }

  /**
   * Format date for display
   */
  formatDate(date: string | Date): string {
    const announcementDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (announcementDate.toDateString() === today.toDateString()) {
      return announcementDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      });
    } else if (announcementDate.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return announcementDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
  }

  /**
   * Handle file download
   */
  downloadFile(fileName: string): void {
    // In a real application, this would trigger an actual download
    console.log('Downloading:', fileName);
  }
}
