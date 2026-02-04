import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard';
import { EmployeeDashboardComponent } from './employee/employee-dashboard/employee-dashboard';
import { EmployeeDirectoryComponent } from './employee/employee-directory/employee-directory';
import { EmployeeDetailsComponent } from './employee/employee-details/employee-details';
import { EmployeeProfileComponent } from './employee/employee-profile/employee-profile';
import { ManageEmployeesComponent } from './admin/manage-employees/manage-employees';
import { AddEditEmployeeComponent } from './admin/add-edit-employee/add-edit-employee';
import { AdminViewEmployeeComponent } from './admin/admin-view-employee/admin-view-employee';
import { EmployeeLeavesComponent } from './employee/leaves/leaves';
 import { LeavesApprovalComponent } from './admin/leaves-approval/leaves-approval';
import { AdminReportsComponent } from './admin/reports/reports';
import { DashboardHomeComponent } from './employee/dashboard/pages/dashboard-home/dashboard-home';
import { SettingsPageComponent } from './employee/dashboard/pages/settings-page/settings-page';
import { WorkProgressComponent } from './shared/components/work-progress/work-progress.component';
import { AuthGuard } from './auth/auth.guard';
import { RoleGuard } from './auth/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  {
    path: 'dashboard',
    component: DashboardHomeComponent,
    canActivate: [AuthGuard],
  },

  {
    path: 'employee',
    component: EmployeeDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'employee' },
    children: [
      { path: 'directory', component: EmployeeDirectoryComponent },
      { path: 'details/:id', component: EmployeeDetailsComponent },
      { path: 'profile', component: EmployeeProfileComponent },
      { path: 'leaves', component: EmployeeLeavesComponent },
      { path: 'settings', component: SettingsPageComponent },
      { path: 'work-progress', component: WorkProgressComponent },
      { path: '', redirectTo: 'directory', pathMatch: 'full' }
    ]
  },

  {
    path: 'admin',
    component: AdminDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'admin' },
    children: [
      { path: 'manage-employees', component: ManageEmployeesComponent },
      { path: 'add-employee', component: AddEditEmployeeComponent },
      { path: 'edit/:id', component: AddEditEmployeeComponent },
      { path: 'view/:id', component: AdminViewEmployeeComponent },
      { path: 'leaves-approval', component: LeavesApprovalComponent },
      { path: 'reports', component: AdminReportsComponent },
      { path: 'settings', component: SettingsPageComponent },
      { path: 'work-progress', component: WorkProgressComponent },
      { path: '', redirectTo: 'manage-employees', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: 'login' }
];
