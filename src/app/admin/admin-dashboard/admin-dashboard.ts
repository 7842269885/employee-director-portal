import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TopbarComponent } from '../../shared/topbar/topbar';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { EmployeeService } from '../../services/employee.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, TopbarComponent, SidebarComponent],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboardComponent {
  totalEmployees = 0;
  userName = '';
  
  constructor(private svc: EmployeeService, private auth: AuthService) {
    this.totalEmployees = this.svc.list().length;
    const user = this.auth.getUser();
    this.userName = user?.name || 'User';
  }
}
