import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeaveService } from '../../shared/services/leave.service';
import { Leave } from '../../shared/models/models';

@Component({
  selector: 'app-leaves-approval',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leaves-approval.html',
  styleUrls: ['./leaves-approval.css']
})
export class LeavesApprovalComponent implements OnInit {
  leaves: Leave[] = [];
  processing: string | null = null;

  constructor(private leaveService: LeaveService) {}

  ngOnInit() {
    this.leaves = this.leaveService.getAllLeaves();
  }

  approve(leaveId: string) {
    this.processing = leaveId;
    setTimeout(() => {
      this.leaveService.updateLeaveStatus(leaveId, 'approved', 'Admin');
      this.processing = null;
      // Refresh display
      this.leaves = [...this.leaves];
    }, 500);
  }

  reject(leaveId: string) {
    this.processing = leaveId;
    setTimeout(() => {
      this.leaveService.updateLeaveStatus(leaveId, 'rejected', 'Admin');
      this.processing = null;
      // Refresh display
      this.leaves = [...this.leaves];
    }, 500);
  }

  getPendingCount(): number {
    return this.leaves.filter(l => l.status === 'pending').length;
  }
}

