import { Component, inject, OnInit, signal, Signal } from '@angular/core';
import { BackButton } from "../../../components/back-button/back-button";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Department, Designation } from '../../../models/department';
import { EmployeeService } from '../../../services/employee-service';
import { Employee } from '../../../models/employee';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { Shimmer } from "../../../components/shimmer/shimmer";
import { EmployeeState } from '../../../services/employee-state';

@Component({
  selector: 'app-employee-form',
  imports: [BackButton, ReactiveFormsModule, CommonModule, Shimmer],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements OnInit {
  EmployeeService = inject(EmployeeService);
  employeeState = inject(EmployeeState);
  toast = inject(ToastrService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  departments = this.employeeState.departments;
  designations = signal<Designation[]>([]);
  isLoading = signal(false);
  isEditMode = signal(false);
  employeeId = signal<number | null>(null);


  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if(id) {
      this.isEditMode.set(true);
      this.employeeId.set(Number(id));
      this.loadEmployeeData(Number(id));
    }
  }

  loadEmployeeData(employeeId: number) {
    this.isLoading.set(true);
    this.EmployeeService.getEmployeeById(employeeId).subscribe({
      next: (employee: Employee) => {
        this.form.patchValue({
          ...employee,
          departmentId: employee.departmentId,
          dateOfJoining: new Date(employee.dateOfJoining).toISOString().split('T')[0],
        });
        this.loadDesignationsByDepartment(employee.departmentId!, employee.designationId);
      },
      error: () => {
        this.toast.error('Error loading employee data.');
      },
      complete: () => {
        this.isLoading.set(false);
      }
    });
  }

  onDepartmentChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const departmentId = Number(selectElement.value);

    this.form.controls.designationId.reset();
    this.designations.set([]);

    if(departmentId) {
      this.loadDesignationsByDepartment(departmentId);
    }
  }

  loadDesignationsByDepartment(departmentId: number, patchDesignationId?: number) {
    this.EmployeeService.getDesignationsByDepartmentId(departmentId).subscribe({
      next: (designations: Designation[]) => {
        this.designations.set(designations);
        if(patchDesignationId) {
          this.form.patchValue({ designationId: patchDesignationId });
        }
      },
      error: () => {
        this.toast.error('Error loading designations.');
      }
    });
  }

  form = new FormGroup({
    fullName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required]),
    gender: new FormControl('', [Validators.required]),
    employeeType: new FormControl('', [Validators.required]),
    departmentId: new FormControl<number | null>(null, [Validators.required]),
    designationId: new FormControl<number | null>(null, [Validators.required]),
    dateOfJoining: new FormControl('', [Validators.required]),
    salary: new FormControl<number | null>(null, [Validators.required]),
  })

  onSubmit() {
    if(this.form.invalid) return;

    const payload = {
      employeeId: this.isEditMode() ? this.employeeId() : 0,
      ...this.form.value,
       dateOfJoining: new Date(this.form.value.dateOfJoining!).toISOString(),
    }

    if(this.isEditMode()) {
      this.EmployeeService.updateEmployee(this.employeeId()!, payload as Employee).subscribe({
        next: () => {
          this.toast.success('Employee updated successfully!');
          this.router.navigate(['/employees']);
        },
        error: () => {
          this.toast.error('Error updating employee.');
        }
      });
    } else {
      this.EmployeeService.createEmployee(payload as Employee).subscribe({
        next: () => {
          this.form.reset();
          this.toast.success('Employee created successfully!');
        },
        error: () => {
          this.toast.error('Error creating employee.');
        }
      });
    }

    this.form.reset();
  }

}
