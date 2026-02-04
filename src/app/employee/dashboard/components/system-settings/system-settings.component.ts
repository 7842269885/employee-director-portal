/**
 * System Settings Component
 * Manage notification preferences and system settings
 */

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface NotificationPreference {
  id: string;
  category: string;
  subcategories: SubCategory[];
  icon: string;
}

interface SubCategory {
  id: string;
  label: string;
  email: boolean;
  push: boolean;
  sms: boolean;
}

@Component({
  selector: 'app-system-settings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './system-settings.html',
  styleUrls: ['./system-settings.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SystemSettingsComponent {
  theme = signal<'light' | 'dark'>('light');
  language = signal('en');
  timezone = signal('IST');

  notificationPreferences = signal<NotificationPreference[]>([
    {
      id: 'work',
      category: 'Work & Tasks',
      icon: 'assignment',
      subcategories: [
        { id: 'newTask', label: 'New task assigned', email: true, push: true, sms: false },
        { id: 'taskDue', label: 'Task due soon', email: true, push: true, sms: false },
        { id: 'taskCompleted', label: 'Task completed', email: false, push: true, sms: false }
      ]
    },
    {
      id: 'leave',
      category: 'Leave & Attendance',
      icon: 'beach_access',
      subcategories: [
        { id: 'leaveApproved', label: 'Leave approved', email: true, push: true, sms: true },
        { id: 'leaveRejected', label: 'Leave rejected', email: true, push: true, sms: true },
        { id: 'attendanceAlert', label: 'Attendance alerts', email: true, push: false, sms: false }
      ]
    },
    {
      id: 'announcements',
      category: 'Announcements & Updates',
      icon: 'notifications_active',
      subcategories: [
        { id: 'newAnnouncement', label: 'New announcement', email: true, push: true, sms: false },
        { id: 'eventReminder', label: 'Event reminders', email: true, push: true, sms: false },
        { id: 'systemUpdate', label: 'System updates', email: true, push: false, sms: false }
      ]
    },
    {
      id: 'security',
      category: 'Security & Account',
      icon: 'security',
      subcategories: [
        { id: 'newLogin', label: 'New login detected', email: true, push: true, sms: true },
        { id: 'passwordChange', label: 'Password changed', email: true, push: true, sms: true },
        { id: 'suspiciousActivity', label: 'Suspicious activity', email: true, push: true, sms: true }
      ]
    }
  ]);

  toggleNotification(preferenceId: string, subcategoryId: string, channel: string): void {
    const prefs = this.notificationPreferences();
    const pref = prefs.find(p => p.id === preferenceId);
    if (pref) {
      const sub = pref.subcategories.find(s => s.id === subcategoryId);
      if (sub) {
        if (channel === 'email') sub.email = !sub.email;
        if (channel === 'push') sub.push = !sub.push;
        if (channel === 'sms') sub.sms = !sub.sms;
        this.notificationPreferences.set([...prefs]);
      }
    }
  }

  setTheme(newTheme: 'light' | 'dark'): void {
    this.theme.set(newTheme);
    document.documentElement.style.colorScheme = newTheme;
  }

  setLanguage(lang: string): void {
    this.language.set(lang);
  }

  setTimezone(tz: string): void {
    this.timezone.set(tz);
  }

  savePreferences(): void {
    alert('Preferences saved successfully!');
  }
}
