import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot) {
    const required = route.data['role'] as 'employee' | 'admin' | undefined;
    if (!required) return true;
    if (this.auth.isAuthenticated() && this.auth.hasRole(required)) return true;
    this.router.navigate(['/login']);
    return false;
  }
}
