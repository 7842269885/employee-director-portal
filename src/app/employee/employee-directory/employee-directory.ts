import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EmployeeService, Employee } from '../../services/employee.service';

@Component({
  selector: 'app-employee-directory',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './employee-directory.html',
  styleUrls: ['./employee-directory.css']
})
export class EmployeeDirectoryComponent {
  query = '';
  dept = '';
  location = '';
  employees: Employee[] = [];

  constructor(private svc: EmployeeService) {
    this.employees = this.svc.list();
  }

  get filtered() {
    return this.employees.filter(e => {
      const q = this.query.trim().toLowerCase();
      if (q && !(e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q))) return false;
      if (this.dept && e.department !== this.dept) return false;
      if (this.location && e.location !== this.location) return false;
      return true;
    });
  }
}
