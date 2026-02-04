/**
 * Dashboard Header Component
 * Sticky top header with logo, navigation, notifications, and user profile
 */

import { Component, ChangeDetectionStrategy, signal, inject, computed, EventEmitter, Output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { DashboardDataService } from '../../../../shared/services/dashboard-data.service';
import { Notification } from '../../../../shared/models/dashboard.models';

@Component({
  selector: 'app-dashboard-header',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './dashboard-header.html',
  styleUrls: ['./dashboard-header.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardHeaderComponent {
  private dashboardService = inject(DashboardDataService);

  @Output() sidebarToggle = new EventEmitter<void>();
  
  dashboardData = this.dashboardService.getDashboardData();
  showUserMenu = signal(false);
  showNotificationDropdown = signal(false);

  // Computed signal for first 3 notifications with proper typing
  recentNotifications = computed(() => {
    const data = this.dashboardData();
    const notifs = data?.notifications || [] as Notification[];
    return notifs.slice(0, 3);
  });

  toggleUserMenu(): void {
    this.showUserMenu.update(v => !v);
    this.showNotificationDropdown.set(false);
  }

  toggleNotifications(): void {
    this.showNotificationDropdown.update(v => !v);
    this.showUserMenu.set(false);
  }

  emitSidebarToggle(): void {
    this.sidebarToggle.emit();
  }

  logout(): void {
    console.log('User logged out');
    this.showUserMenu.set(false);
  }

  closeMenus(): void {
    this.showUserMenu.set(false);
    this.showNotificationDropdown.set(false);
  }
}
