// User model
export interface User {
  id?: string;
  name?: string;
  email?: string;
  role: 'employee' | 'admin';
}

// Employee model
export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  location: string;
  avatarUrl?: string;
}

// Leave model
export interface Leave {
  id: string;
  employeeId: string;
  employeeName?: string;
  type: 'annual' | 'sick' | 'casual' | 'unpaid';
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedDate: string;
  approvedBy?: string;
}

// Leave balance model
export interface LeaveBalance {
  type: 'annual' | 'sick' | 'casual';
  total: number;
  used: number;
  available: number;
}
