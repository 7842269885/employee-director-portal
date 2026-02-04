import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../shared/models/models';

@Component({
  selector: 'app-admin-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrls: ['./reports.css']
})
export class AdminReportsComponent {
  employees: Employee[] = [];
  departments: string[] = [];
  locations: string[] = [];

  constructor(private employeeService: EmployeeService) {
    this.employees = this.employeeService.list();
    this.departments = [...new Set(this.employees.map(e => e.department))];
    this.locations = [...new Set(this.employees.map(e => e.location))];
  }

  getDepartmentCount(dept: string): number {
    return this.employees.filter(e => e.department === dept).length;
  }

  getLocationCount(loc: string): number {
    return this.employees.filter(e => e.location === loc).length;
  }
}
