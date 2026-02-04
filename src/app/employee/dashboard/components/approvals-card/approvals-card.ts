import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardDataService } from '../../../../shared/services/dashboard-data.service';
import { Approval } from '../../../../shared/models/dashboard.models';

/**
 * Approvals Card Component
 * 
 * Displays pending approvals for various items (leave, courses, tasks, etc.)
 * Features:
 * - List of pending approvals with requester info
 * - Approval status badges
 * - Action buttons (Approve/Reject)
 * - Color-coded priority indicators
 * - Approval type icons
 * 
 * Data Source: dashboardDataService.getDashboardData() signal
 */
@Component({
  selector: 'app-approvals-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './approvals-card.html',
  styleUrl: './approvals-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApprovalsCardComponent {
  private dashboardDataService = inject(DashboardDataService);

  // Get dashboard data from service
  dashboardData = this.dashboardDataService.getDashboardData();

  // Computed: Pending approvals count
  pendingApprovalsCount = computed(() => {
    return this.dashboardData()?.approvals?.filter((a: Approval) => a.status === 'pending').length || 0;
  });

  // Computed: Sorted approvals list (pending first)
  sortedApprovals = computed(() => {
    const approvals = [...(this.dashboardData()?.approvals || [])] as Approval[];
    return approvals.sort((a: Approval, b: Approval) => {
      // Pending first
      if (a.status === 'pending' && b.status !== 'pending') return -1;
      if (a.status !== 'pending' && b.status === 'pending') return 1;
      // Then by date (newest first)
      return new Date(b.requestDate).getTime() - new Date(a.requestDate).getTime();
    });
  });

  /**
   * Get icon for approval type
   */
  getTypeIcon(type: string): string {
    switch (type) {
      case 'leave':
        return '🏖️';
      case 'course':
        return '📚';
      case 'task':
        return '✓';
      case 'equipment':
        return '🖥️';
      default:
        return '📋';
    }
  }

  /**
   * Get label for approval type
   */
  getTypeLabel(type: string): string {
    switch (type) {
      case 'leave':
        return 'Leave';
      case 'course':
        return 'Course';
      case 'task':
        return 'Task';
      case 'equipment':
        return 'Equipment';
      default:
        return 'Approval';
    }
  }

  /**
   * Get status class for badge
   */
  getStatusClass(status: string): string {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'approved':
        return 'status-approved';
      case 'rejected':
        return 'status-rejected';
      default:
        return '';
    }
  }

  /**
   * Handle approval action
   */
  approveRequest(approval: Approval): void {
    this.dashboardDataService.approveRequest(approval.id);
  }

  /**
   * Handle rejection action
   */
  rejectRequest(approval: Approval): void {
    this.dashboardDataService.rejectRequest(approval.id);
  }

  /**
   * Get priority level color
   */
  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'high':
        return '#dc2626'; // Red
      case 'medium':
        return '#f59e0b'; // Amber
      case 'low':
        return '#10b981'; // Green
      default:
        return '#6b7280'; // Grey
    }
  }
}
