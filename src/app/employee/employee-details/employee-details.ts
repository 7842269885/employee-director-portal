import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { EmployeeService, Employee } from '../../services/employee.service';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './employee-details.html',
  styleUrls: ['./employee-details.css']
})
export class EmployeeDetailsComponent {
  emp: Employee | null = null;
  constructor(private route: ActivatedRoute, private svc: EmployeeService) {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.emp = this.svc.findById(id);
  }
}
