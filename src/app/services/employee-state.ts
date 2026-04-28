import { inject, Injectable, OnInit, signal } from '@angular/core';
import { Department, Designation } from '../models/department';
import { EmployeeService } from './employee-service';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class EmployeeState {

  employeeService = inject(EmployeeService);
  toast = inject(ToastrService);

  departments = signal<Department[]>([]);

  constructor() {
     this.getAllDepartments();
  }

  getAllDepartments() {
    this.employeeService.getDepartments().subscribe({
      next: (departments: Department[]) => {
        this.departments.set(departments);
      },
      error: () => {
        this.toast.error('Error fetching departments');
      }
    })
  }

}
