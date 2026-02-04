import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EmployeeService, Employee } from '../../services/employee.service';

@Component({
  selector: 'app-add-edit-employee',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-edit-employee.html',
  styleUrls: ['./add-edit-employee.css']
})
export class AddEditEmployeeComponent {
  model: Employee = { id: '', name: '', department: '', role: '', email: '', location: '' };
  editMode = false;

  constructor(private svc: EmployeeService, private router: Router, private route: ActivatedRoute) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const found = this.svc.findById(id);
      if (found) { this.model = { ...found }; this.editMode = true; }
    }
  }

  save() {
    if (this.editMode) {
      this.svc.update(this.model.id, this.model);
    } else {
      this.svc.add(this.model);
    }
    this.router.navigate(['/admin/manage-employees']);
  }

  cancel() { this.router.navigate(['/admin/manage-employees']); }
}
