import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../shared/services/leave.service';
import { LeaveBalance, Leave } from '../../shared/models/models';

@Component({
  selector: 'app-employee-leaves',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './leaves.html',
  styleUrls: ['./leaves.css']
})
export class EmployeeLeavesComponent implements OnInit {
  balances: LeaveBalance[] = [];
  leaveHistory: Leave[] = [];

  // Form fields
  leaveType = 'annual';
  fromDate = '';
  toDate = '';
  reason = '';
  submitting = false;
  submitMessage = '';

  constructor(private leaveService: LeaveService) {}

  ngOnInit() {
    this.balances = this.leaveService.getBalance();
    this.leaveHistory = this.leaveService.getEmployeeLeaves('E999');
  }

  applyLeave() {
    if (!this.fromDate || !this.toDate || !this.reason.trim()) {
      this.submitMessage = 'Please fill in all fields';
      return;
    }

    this.submitting = true;
    setTimeout(() => {
      const newLeave = this.leaveService.applyLeave({
        employeeId: 'E999',
        employeeName: 'Mock Employee',
        type: this.leaveType as any,
        fromDate: this.fromDate,
        toDate: this.toDate,
        days: this.calculateDays(),
        reason: this.reason
      });

      this.leaveHistory.push(newLeave);
      this.submitMessage = 'Leave request submitted successfully!';
      this.resetForm();
      this.submitting = false;
    }, 500);
  }

  resetForm() {
    this.leaveType = 'annual';
    this.fromDate = '';
    this.toDate = '';
    this.reason = '';
  }

  calculateDays(): number {
    if (!this.fromDate || !this.toDate) return 0;
    const from = new Date(this.fromDate);
    const to = new Date(this.toDate);
    return Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  }
}
