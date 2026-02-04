/**
 * Dashboard Sidebar Component
 * Collapsible left navigation sidebar
 */

import { Component, ChangeDetectionStrategy, signal, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  route?: string;
  children?: MenuItem[];
}

@Component({
  selector: 'app-dashboard-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard-sidebar.html',
  styleUrls: ['./dashboard-sidebar.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardSidebarComponent {
  @Input() set collapsed(value: boolean) {
    this.isCollapsed.set(value);
  }

  isCollapsed = signal(false);
  expandedMenus = signal<Set<string>>(new Set());

  menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'dashboard',
      route: '/dashboard'
    },
    {
      id: 'directory',
      label: 'Employee Directory',
      icon: 'groups',
      route: '/employee/directory'
    },
    {
      id: 'profile',
      label: 'My Profile',
      icon: 'account_circle',
      route: '/employee/profile'
    },
    {
      id: 'leave',
      label: 'Leave Management',
      icon: 'beach_access',
      route: '/employee/leaves'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'settings',
      route: '/employee/settings'
    }
  ];

  toggleCollapse(): void {
    this.isCollapsed.update(v => !v);
  }

  toggleSubmenu(menuId: string): void {
    const expanded = new Set(this.expandedMenus());
    if (expanded.has(menuId)) {
      expanded.delete(menuId);
    } else {
      expanded.add(menuId);
    }
    this.expandedMenus.set(expanded);
  }

  isMenuExpanded(menuId: string): boolean {
    return this.expandedMenus().has(menuId);
  }

  closeMenu(): void {
    if (window.innerWidth < 768) {
      this.isCollapsed.set(true);
    }
  }
}
