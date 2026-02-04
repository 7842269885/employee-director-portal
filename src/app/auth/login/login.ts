// No changes needed as the LoginComponent is already standalone with CommonModule and FormsModule imported.
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  role: 'employee' | 'admin' = 'employee';
  identifier = '';
  password = '';
  loading = false;
  error = '';

  constructor(private router: Router, private auth: AuthService) {}

  async login(): Promise<void> {
    this.error = '';

    // Validate input fields
    if (!this.identifier.trim() || !this.password.trim()) {
      this.error = 'Please fill in all fields';
      return;
    }

    this.loading = true;
    try {
      // Route based on role and authenticate
      if (this.role === 'employee') {
        await this.auth.loginEmployee(this.identifier, this.password);
        this.router.navigate(['/employee']);
      } else {
        await this.auth.loginAdmin(this.identifier, this.password);
        this.router.navigate(['/admin']);
      }
    } catch (error) {
      this.error = this.getErrorMessage(error);
    } finally {
      this.loading = false;
    }
  }

  private getErrorMessage(error: any): string {
    if (typeof error === 'string') return error;
    if (error?.message) return error.message;
    return 'Login failed. Please try again.';
  }
}
