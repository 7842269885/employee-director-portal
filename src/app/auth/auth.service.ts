import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface User { id?: string; name?: string; email?: string; role: 'employee' | 'admin' }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private storageKey = 'mock_user';

  constructor(private router: Router) {}

  private setUser(u: User | null) {
    if (u) { localStorage.setItem(this.storageKey, JSON.stringify(u)); }
    else { localStorage.removeItem(this.storageKey); }
  }

  getUser(): User | null {
    const v = localStorage.getItem(this.storageKey);
    return v ? JSON.parse(v) as User : null;
  }

  isAuthenticated() { return !!this.getUser(); }

  hasRole(r: 'employee' | 'admin') {
    const u = this.getUser();
    return !!u && u.role === r;
  }

  // Mock login: accepts any non-empty credentials but distinguishes admin vs employee
  loginEmployee(identifier: string, password: string): Promise<User> {
    return new Promise((res, rej) => {
      setTimeout(() => {
        if (!identifier || !password) return rej('Missing credentials');
        const user: User = { id: 'E999', name: 'Mock Employee', email: identifier, role: 'employee' };
        this.setUser(user); res(user);
      }, 700);
    });
  }

  loginAdmin(email: string, password: string): Promise<User> {
    return new Promise((res, rej) => {
      setTimeout(() => {
        if (!email || !password) return rej('Missing credentials');
        // simple mock: admin@example.com preferred but accept any non-empty
        const user: User = { id: 'A001', name: 'Mock Admin', email, role: 'admin' };
        this.setUser(user); res(user);
      }, 700);
    });
  }

  logout() { this.setUser(null); this.router.navigate(['/login']); }
}
