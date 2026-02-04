import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EmployeeService, Employee } from '../../services/employee.service';

@Component({
  selector: 'app-manage-employees',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './manage-employees.html',
  styleUrls: ['./manage-employees.css']
})
export class ManageEmployeesComponent {
  employees: Employee[] = [];
  constructor(private svc: EmployeeService) {
    this.employees = this.svc.list();
  }

  delete(id: string) {
    if (confirm('Delete employee ' + id + '?')) {
      this.svc.delete(id);
      this.employees = this.svc.list();
    }
  }
}
