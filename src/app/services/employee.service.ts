import { Injectable } from '@angular/core';

export interface Employee {
  id: string;
  name: string;
  department: string;
  role: string;
  email: string;
  location: string;
  avatarUrl?: string;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private employees: Employee[] = [
    { id: 'E001', name: 'Alice Johnson', department: 'Engineering', role: 'Software Engineer', email: 'alice.johnson@example.com', location: 'Bengaluru', avatarUrl: '' },
    { id: 'E002', name: 'Bob Smith', department: 'Design', role: 'Product Designer', email: 'bob.smith@example.com', location: 'Hyderabad', avatarUrl: '' },
    { id: 'E003', name: 'Carol Lee', department: 'HR', role: 'HR Manager', email: 'carol.lee@example.com', location: 'Pune', avatarUrl: '' }
  ];

  list() {
    return [...this.employees];
  }

  findById(id: string) {
    return this.employees.find(e => e.id === id) || null;
  }

  add(emp: Employee) {
    this.employees.push(emp);
  }

  update(id: string, patch: Partial<Employee>) {
    const idx = this.employees.findIndex(e => e.id === id);
    if (idx >= 0) {
      this.employees[idx] = { ...this.employees[idx], ...patch };
    }
  }

  delete(id: string) {
    this.employees = this.employees.filter(e => e.id !== id);
  }
}
