import { Component, ChangeDetectionStrategy, signal, computed, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TopbarComponent } from '../../shared/topbar/topbar';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { EmployeeService, Employee } from '../../services/employee.service';

interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  departmentCount: number;
  averageExpectancy: string;
}

interface DepartmentMetrics {
  name: string;
  count: number;
  percentage: number;
}

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterModule, TopbarComponent, SidebarComponent, DatePipe]
})
export class AdminDashboardComponent {
  private employeeService = inject(EmployeeService);

  // State signals
  employees = signal<Employee[]>([]);
  selectedDateRange = signal<{ start: Date; end: Date }>({
    start: new Date(new Date().setDate(new Date().getDate() - 30)),
    end: new Date()
  });
  isLoading = signal(false);
  searchTerm = signal('');
  currentDate = signal(new Date());

  // Computed properties for derived state
  dashboardStats = computed(() => {
    const emps = this.employees();
    const uniqueDepts = new Set(emps.map(e => e.department));

    return {
      totalEmployees: emps.length,
      activeEmployees: emps.length,
      departmentCount: uniqueDepts.size,
      averageExpectancy: '12+ years'
    } as DashboardStats;
  });

  departmentMetrics = computed(() => {
    const emps = this.employees();
    const total = emps.length || 1;
    const deptMap = new Map<string, number>();

    emps.forEach(emp => {
      deptMap.set(emp.department, (deptMap.get(emp.department) || 0) + 1);
    });

    return Array.from(deptMap.entries())
      .map(([name, count]) => ({
        name,
        count,
        percentage: Math.round((count / total) * 100)
      }))
      .sort((a, b) => b.count - a.count) as DepartmentMetrics[];
  });

  filteredEmployees = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.employees().filter(emp =>
      emp.name.toLowerCase().includes(term) ||
      emp.email.toLowerCase().includes(term) ||
      emp.department.toLowerCase().includes(term)
    );
  });

  recentEmployees = computed(() => {
    return this.filteredEmployees().slice(0, 5);
  });

  constructor() {
    this.loadEmployees();
  }

  private loadEmployees(): void {
    this.isLoading.set(true);
    try {
      const emps = this.employeeService.list();
      this.employees.set(emps);
    } catch (error) {
      console.error('Error loading employees:', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  updateSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchTerm.set(target.value);
  }

  updateDateRange(start: Date, end: Date): void {
    this.selectedDateRange.set({ start, end });
  }

  refreshData(): void {
    this.loadEmployees();
  }
}
