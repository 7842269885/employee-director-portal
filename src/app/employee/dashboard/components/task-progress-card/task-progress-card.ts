import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardDataService } from '../../../../shared/services/dashboard-data.service';
import { TaskProgress } from '../../../../shared/models/dashboard.models';

/**
 * Task Progress Card Component
 * 
 * Displays ongoing work progress with task status breakdown.
 * Features:
 * - Summary statistics (total, completed, pending, in-progress)
 * - Progress bars for each task status
 * - List of individual tasks with progress indicators
 * - Color-coded status (completed: green, pending: grey, in-progress: teal)
 * 
 * Data Source: dashboardDataService.getDashboardData() signal
 */
@Component({
  selector: 'app-task-progress-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-progress-card.html',
  styleUrl: './task-progress-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskProgressCardComponent {
  private dashboardDataService = inject(DashboardDataService);

  // Get dashboard data from service
  dashboardData = this.dashboardDataService.getDashboardData();

  // Computed: Total tasks
  totalTasks = computed(() => {
    return this.dashboardData()?.taskProgress?.length || 0;
  });

  // Computed: Count of completed tasks
  completedTasks = computed(() => {
    return this.dashboardData()?.taskProgress?.filter((t: TaskProgress) => t.status === 'completed').length || 0;
  });

  // Computed: Count of pending tasks
  pendingTasks = computed(() => {
    return this.dashboardData()?.taskProgress?.filter((t: TaskProgress) => t.status === 'pending').length || 0;
  });

  // Computed: Count of in-progress tasks
  inProgressTasks = computed(() => {
    return this.dashboardData()?.taskProgress?.filter((t: TaskProgress) => t.status === 'in-progress').length || 0;
  });

  // Computed: Overall completion percentage
  completionPercentage = computed(() => {
    const total = this.totalTasks();
    if (total === 0) return 0;
    return Math.round((this.completedTasks() / total) * 100);
  });

  // Computed: Sorted task list
  sortedTasks = computed(() => {
    const tasks = [...(this.dashboardData()?.taskProgress || [])];
    // Sort: in-progress first, then pending, then completed
    return tasks.sort((a, b) => {
      const statusOrder: { [key: string]: number } = {
        'in-progress': 0,
        'pending': 1,
        'completed': 2
      };
      return (statusOrder[a.status] || 999) - (statusOrder[b.status] || 999);
    });
  });

  /**
   * Get color class for status badge
   */
  getStatusClass(status: string): string {
    switch (status) {
      case 'completed':
        return 'status-completed';
      case 'pending':
        return 'status-pending';
      case 'in-progress':
        return 'status-in-progress';
      default:
        return '';
    }
  }

  /**
   * Get display text for status
   */
  getStatusText(status: string): string {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'pending':
        return 'Pending';
      case 'in-progress':
        return 'In Progress';
      default:
        return status;
    }
  }

  /**
   * Get icon for status
   */
  getStatusIcon(status: string): string {
    switch (status) {
      case 'completed':
        return '✓';
      case 'pending':
        return '◯';
      case 'in-progress':
        return '⟳';
      default:
        return '';
    }
  }

  /**
   * Calculate width percentage for progress bar
   */
  getProgressWidth(count: number): number {
    const total = this.totalTasks();
    if (total === 0) return 0;
    return (count / total) * 100;
  }
}
