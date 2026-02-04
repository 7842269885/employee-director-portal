/**
 * Password Change Component
 * Allow users to change their password with validation
 */

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface PasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

@Component({
  selector: 'app-password-change',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './password-change.html',
  styleUrls: ['./password-change.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PasswordChangeComponent {
  form = signal<PasswordForm>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  showCurrentPassword = signal(false);
  showNewPassword = signal(false);
  showConfirmPassword = signal(false);
  isLoading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  passwordRequirements = [
    { label: 'At least 8 characters', check: (pwd: string) => pwd.length >= 8 },
    { label: 'Uppercase letter (A-Z)', check: (pwd: string) => /[A-Z]/.test(pwd) },
    { label: 'Lowercase letter (a-z)', check: (pwd: string) => /[a-z]/.test(pwd) },
    { label: 'Number (0-9)', check: (pwd: string) => /[0-9]/.test(pwd) },
    { label: 'Special character (!@#$%^&*)', check: (pwd: string) => /[!@#$%^&*]/.test(pwd) }
  ];

  updateField(field: keyof PasswordForm, value: string): void {
    const current = this.form();
    this.form.set({ ...current, [field]: value });
    this.errorMessage.set('');
  }

  getPasswordStrength(password: string): { score: number; label: string; color: string } {
    let score = 0;
    this.passwordRequirements.forEach(req => {
      if (req.check(password)) score++;
    });

    if (score <= 1) return { score, label: 'Weak', color: '#dc2626' };
    if (score <= 3) return { score, label: 'Fair', color: '#f59e0b' };
    if (score <= 4) return { score, label: 'Good', color: '#10b981' };
    return { score, label: 'Strong', color: '#0d47a1' };
  }

  isPasswordValid(): boolean {
    const f = this.form();
    return f.currentPassword.length > 0 &&
           f.newPassword.length >= 8 &&
           f.newPassword === f.confirmPassword &&
           this.passwordRequirements.every(req => req.check(f.newPassword));
  }

  togglePasswordVisibility(field: string): void {
    if (field === 'current') this.showCurrentPassword.update(v => !v);
    if (field === 'new') this.showNewPassword.update(v => !v);
    if (field === 'confirm') this.showConfirmPassword.update(v => !v);
  }

  submitPasswordChange(): void {
    const f = this.form();

    // Validation
    if (!f.currentPassword.trim()) {
      this.errorMessage.set('Current password is required');
      return;
    }

    if (f.newPassword !== f.confirmPassword) {
      this.errorMessage.set('New passwords do not match');
      return;
    }

    if (!this.isPasswordValid()) {
      this.errorMessage.set('New password does not meet requirements');
      return;
    }

    if (f.currentPassword === f.newPassword) {
      this.errorMessage.set('New password must be different from current password');
      return;
    }

    this.isLoading.set(true);
    this.successMessage.set('');

    // Simulate API call
    setTimeout(() => {
      this.successMessage.set('✓ Password changed successfully! You will be logged out in 5 seconds.');
      this.form.set({ currentPassword: '', newPassword: '', confirmPassword: '' });
      this.isLoading.set(false);

      // Auto-logout after 5 seconds
      setTimeout(() => {
        // Navigate to login
        window.location.href = '/login';
      }, 5000);
    }, 1500);
  }

  resetForm(): void {
    this.form.set({ currentPassword: '', newPassword: '', confirmPassword: '' });
    this.successMessage.set('');
    this.errorMessage.set('');
  }
}
