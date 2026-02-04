import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { EmployeeService, Employee } from '../../services/employee.service';

@Component({
  selector: 'app-admin-view-employee',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-view-employee.html',
  styleUrls: ['./admin-view-employee.css']
})
export class AdminViewEmployeeComponent {
  emp: Employee | null = null;
  constructor(private route: ActivatedRoute, private svc: EmployeeService) {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.emp = this.svc.findById(id);
  }
}
