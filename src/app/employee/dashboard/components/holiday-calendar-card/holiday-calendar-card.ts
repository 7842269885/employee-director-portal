import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardDataService } from '../../../../shared/services/dashboard-data.service';
import { Holiday } from '../../../../shared/models/dashboard.models';

/**
 * Holiday Calendar Card Component
 * 
 * Displays an interactive calendar view with highlighted holidays and special events.
 * Features:
 * - Monthly calendar grid
 * - Highlighted holidays/events
 * - Navigation between months
 * - Current month highlighted
 * - Holiday badge indicator
 * 
 * Data Source: dashboardDataService.getDashboardData() signal
 */
@Component({
  selector: 'app-holiday-calendar-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './holiday-calendar-card.html',
  styleUrl: './holiday-calendar-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HolidayCalendarCardComponent {
  private dashboardDataService = inject(DashboardDataService);

  // Get dashboard data from service
  dashboardData = this.dashboardDataService.getDashboardData();

  // Current display month
  currentMonth = new Date().getMonth();
  currentYear = new Date().getFullYear();
  today = new Date().getDate();

  // Computed: Calendar days for current month
  calendarDays = computed(() => {
    const year = this.currentYear;
    const month = this.currentMonth;
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Create array of calendar days
    const days: (number | null)[] = [];
    
    // Add empty slots for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    
    // Add actual days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  });

  // Computed: Map of holidays by day
  holidaysByDay = computed(() => {
    const holidays = this.dashboardData()?.holidays || [];
    const holidayMap = new Map<number, Holiday[]>();

    holidays.forEach((holiday: Holiday) => {
      const date = new Date(holiday.date);
      if (date.getMonth() === this.currentMonth && 
          date.getFullYear() === this.currentYear) {
        const day = date.getDate();
        if (!holidayMap.has(day)) {
          holidayMap.set(day, []);
        }
        holidayMap.get(day)!.push(holiday);
      }
    });

    return holidayMap;
  });

  // Month names for display
  monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Day abbreviations for header
  dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  /**
   * Navigate to previous month
   */
  previousMonth(): void {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
  }

  /**
   * Navigate to next month
   */
  nextMonth(): void {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
  }

  /**
   * Navigate to current month/year
   */
  goToToday(): void {
    const now = new Date();
    this.currentMonth = now.getMonth();
    this.currentYear = now.getFullYear();
  }

  /**
   * Check if day has holidays
   */
  hasHoliday(day: number | null): boolean {
    if (!day) return false;
    return this.holidaysByDay().has(day);
  }

  /**
   * Get holidays for a specific day
   */
  getHolidaysForDay(day: number | null): Holiday[] {
    if (!day) return [];
    return this.holidaysByDay().get(day) || [];
  }

  /**
   * Check if day is today
   */
  isToday(day: number | null): boolean {
    if (!day) return false;
    const now = new Date();
    return day === this.today && 
           this.currentMonth === now.getMonth() && 
           this.currentYear === now.getFullYear();
  }

  /**
   * Get holiday name for tooltip
   */
  getHolidayName(day: number | null): string {
    const holidays = this.getHolidaysForDay(day);
    return holidays.map(h => h.name).join(', ');
  }
}
