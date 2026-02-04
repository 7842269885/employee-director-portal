import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { AdminDashboardComponent } from './admin-dashboard';
import { TopbarComponent } from '../../shared/topbar/topbar';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { EmployeeService } from '../../services/employee.service';

describe('AdminDashboardComponent', () => {
  let component: AdminDashboardComponent;
  let fixture: ComponentFixture<AdminDashboardComponent>;
  let employeeService: EmployeeService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AdminDashboardComponent,
        CommonModule,
        TopbarComponent,
        SidebarComponent
      ],
      providers: [EmployeeService]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminDashboardComponent);
    component = fixture.componentInstance;
    employeeService = TestBed.inject(EmployeeService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load employees on init', () => {
    expect(component.employees().length).toBeGreaterThan(0);
  });

  it('should compute dashboard stats correctly', () => {
    const stats = component.dashboardStats();
    expect(stats.totalEmployees).toBeGreaterThan(0);
    expect(stats.departmentCount).toBeGreaterThan(0);
  });

  it('should filter employees by search term', () => {
    component.updateSearch(new Event('input', { bubbles: true }));
    component.searchTerm.set('alice');
    const filtered = component.filteredEmployees();
    expect(filtered.length).toBeLessThanOrEqual(component.employees().length);
  });

  it('should return recent employees', () => {
    const recent = component.recentEmployees();
    expect(recent.length).toBeLessThanOrEqual(5);
  });

  it('should compute department metrics', () => {
    const metrics = component.departmentMetrics();
    expect(metrics.length).toBeGreaterThan(0);
    metrics.forEach(metric => {
      expect(metric.percentage).toBeGreaterThanOrEqual(0);
      expect(metric.percentage).toBeLessThanOrEqual(100);
    });
  });

  it('should refresh data', () => {
    expect(() => component.refreshData()).not.toThrow();
  });
});
