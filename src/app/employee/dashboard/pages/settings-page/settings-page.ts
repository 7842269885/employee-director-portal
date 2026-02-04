/**
 * Dashboard Settings Page Component
 * Main settings page with tabs for different settings sections
 */

import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PasswordChangeComponent } from '../../components/password-change/password-change.component';
import { ProfileSettingsComponent } from '../../components/profile-settings/profile-settings.component';
import { SystemSettingsComponent } from '../../components/system-settings/system-settings.component';
import { SecuritySettingsComponent } from '../../components/security-settings/security-settings.component';

type SettingsTab = 'profile' | 'password' | 'security' | 'system';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [
    CommonModule,
    PasswordChangeComponent,
    ProfileSettingsComponent,
    SystemSettingsComponent,
    SecuritySettingsComponent
  ],
  templateUrl: './settings-page.html',
  styleUrls: ['./settings-page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettingsPageComponent {
  activeTab = signal<SettingsTab>('profile');

  tabs = [
    { id: 'profile' as SettingsTab, label: 'Profile Settings', icon: 'account_circle' },
    { id: 'password' as SettingsTab, label: 'Change Password', icon: 'lock' },
    { id: 'security' as SettingsTab, label: 'Security', icon: 'security' },
    { id: 'system' as SettingsTab, label: 'Preferences', icon: 'tune' }
  ];

  selectTab(tab: SettingsTab): void {
    this.activeTab.set(tab);
  }
}
