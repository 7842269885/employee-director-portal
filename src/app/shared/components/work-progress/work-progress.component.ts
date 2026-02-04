/**
 * Work Progress Component
 * Displays task progress and project status
 */
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface WorkTask {
  id: number;
  title: string;
  description: string;
  progress: number;
  status: 'In Progress' | 'Pending' | 'Completed';
}

@Component({
  selector: 'app-work-progress',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './work-progress.html',
  styleUrls: ['./work-progress.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkProgressComponent {
  tasks = signal<WorkTask[]>([
    {
      id: 1,
      title: 'Employee Onboarding',
      description: 'Processing new employee registrations',
      progress: 75,
      status: 'In Progress'
    },
    {
      id: 2,
      title: 'System Maintenance',
      description: 'Database backup and optimization',
      progress: 30,
      status: 'Pending'
    },
    {
      id: 3,
      title: 'Compliance Review',
      description: 'Q1 compliance audit completed',
      progress: 100,
      status: 'Completed'
    }
  ]);

  getStatusBadgeClass(status: string): string {
    switch(status) {
      case 'In Progress':
        return 'badge-in-progress';
      case 'Pending':
        return 'badge-pending';
      case 'Completed':
        return 'badge-completed';
      default:
        return '';
    }
  }
}
