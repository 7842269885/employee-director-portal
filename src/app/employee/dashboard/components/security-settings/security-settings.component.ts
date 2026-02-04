/**
 * Security Settings Component
 * Manage security settings and two-factor authentication
 */

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SecuritySetting {
  id: string;
  title: string;
  description: string;
  icon: string;
  enabled: boolean;
  action?: string;
}

interface LoginSession {
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

@Component({
  selector: 'app-security-settings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './security-settings.html',
  styleUrls: ['./security-settings.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SecuritySettingsComponent {
  securitySettings = signal<SecuritySetting[]>([
    {
      id: 'twoFactor',
      title: 'Two-Factor Authentication',
      description: 'Add an extra layer of security to your account',
      icon: 'verified_user',
      enabled: true,
      action: 'Configure'
    },
    {
      id: 'sessionTimeout',
      title: 'Automatic Session Timeout',
      description: 'Automatically logout after 30 minutes of inactivity',
      icon: 'schedule',
      enabled: true
    },
    {
      id: 'loginAlert',
      title: 'Login Alerts',
      description: 'Receive notifications when your account is accessed from a new device',
      icon: 'notifications',
      enabled: true
    },
    {
      id: 'suspiciousActivity',
      title: 'Suspicious Activity Detection',
      description: 'Get alerted about unusual login patterns',
      icon: 'warning',
      enabled: false
    }
  ]);

  activeSessions = signal<LoginSession[]>([
    {
      device: 'Chrome on Windows',
      location: 'Chennai, India',
      lastActive: '2 minutes ago',
      current: true
    },
    {
      device: 'Safari on iPad',
      location: 'Chennai, India',
      lastActive: '1 hour ago',
      current: false
    },
    {
      device: 'Chrome on Android',
      location: 'Bangalore, India',
      lastActive: '3 days ago',
      current: false
    }
  ]);

  recentActivity = [
    { date: 'Today', time: '10:30 AM', action: 'Logged in', device: 'Chrome - Windows' },
    { date: 'Today', time: '09:15 AM', action: 'Profile updated', device: 'Safari - iPad' },
    { date: 'Yesterday', time: '05:45 PM', action: 'Logged in', device: 'Chrome - Android' },
    { date: 'Yesterday', time: '03:20 PM', action: 'Password changed', device: 'Chrome - Windows' },
    { date: '2 days ago', time: '11:00 AM', action: 'Logged in', device: 'Safari - iPad' }
  ];

  toggleSetting(settingId: string): void {
    const settings = this.securitySettings();
    const index = settings.findIndex(s => s.id === settingId);
    if (index !== -1) {
      settings[index].enabled = !settings[index].enabled;
      this.securitySettings.set([...settings]);
    }
  }

  logoutAllOtherSessions(): void {
    if (confirm('Are you sure you want to logout from all other devices?')) {
      const sessions = this.activeSessions();
      this.activeSessions.set(sessions.filter(s => s.current));
      alert('You have been logged out from all other devices.');
    }
  }

  revokeSession(index: number): void {
    if (confirm('Are you sure you want to logout from this device?')) {
      const sessions = this.activeSessions();
      sessions.splice(index, 1);
      this.activeSessions.set([...sessions]);
    }
  }
}
