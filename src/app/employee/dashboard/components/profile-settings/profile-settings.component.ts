/**
 * Profile Settings Component
 * Manage user profile information
 */

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ProfileForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  bio: string;
}

@Component({
  selector: 'app-profile-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-settings.html',
  styleUrls: ['./profile-settings.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProfileSettingsComponent {
  form = signal<ProfileForm>({
    firstName: 'Ms.',
    lastName: 'Naidu',
    email: 'ms.naidu@company.com',
    phone: '+91 98765 43210',
    department: 'Engineering',
    designation: 'Software Engineer',
    bio: 'Passionate full-stack developer with expertise in web technologies'
  });

  isEditing = signal(false);
  isLoading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  departments = [
    'Engineering',
    'Management',
    'Science',
    'Commerce',
    'Arts',
    'Law'
  ];

  designations = [
    'Student',
    'Faculty',
    'Head of Department',
    'Director',
    'Dean',
    'Administrator'
  ];

  updateField(field: keyof ProfileForm, value: string): void {
    const current = this.form();
    this.form.set({ ...current, [field]: value });
    this.errorMessage.set('');
  }

  toggleEdit(): void {
    this.isEditing.update(v => !v);
    if (!this.isEditing()) {
      this.successMessage.set('');
      this.errorMessage.set('');
    }
  }

  isFormValid(): boolean {
    const f = this.form();
    return f.firstName.trim().length > 0 &&
           f.lastName.trim().length > 0 &&
           /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) &&
           f.phone.trim().length > 0 &&
           f.department.trim().length > 0 &&
           f.designation.trim().length > 0;
  }

  submitChanges(): void {
    if (!this.isFormValid()) {
      this.errorMessage.set('Please fill in all required fields correctly');
      return;
    }

    this.isLoading.set(true);
    this.successMessage.set('');

    // Simulate API call
    setTimeout(() => {
      this.successMessage.set('✓ Profile updated successfully!');
      this.isLoading.set(false);
      this.isEditing.set(false);
    }, 1500);
  }

  cancelEdit(): void {
    this.isEditing.set(false);
    this.errorMessage.set('');
    // Reset form to original values
    this.form.set({
      firstName: 'Dr.',
      lastName: 'Balamurugan M',
      email: 'balamurugan.m@simats.edu.in',
      phone: '+91 98765 43210',
      department: 'Engineering',
      designation: 'Head of Department',
      bio: 'Experienced engineering professional with 15+ years in academia'
    });
  }
}
