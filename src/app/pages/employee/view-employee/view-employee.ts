import { Component, inject, OnInit, signal } from '@angular/core';
import { Employee } from '../../../models/employee';
import { EmployeeService } from '../../../services/employee-service';
import { ActivatedRoute } from '@angular/router';
import { BackButton } from "../../../components/back-button/back-button";
import { ToastrService } from 'ngx-toastr';
import { Shimmer } from '../../../components/shimmer/shimmer';
import { EmployeeState } from '../../../services/employee-state';

@Component({
  selector: 'app-view-employee',
  imports: [BackButton, Shimmer],
  templateUrl: './view-employee.html',
  styleUrl: './view-employee.css',
})
export class ViewEmployee implements OnInit {
  route = inject(ActivatedRoute);
  toaster = inject(ToastrService);
  employeService = inject(EmployeeService);
  employeeState = inject(EmployeeState);

  employee = signal<Employee | null>(null);
  isLoading = signal(false);
  departmentName = signal<string>('');
  designationName = signal<string>('');
  nameInitials = signal<string>('');

  ngOnInit() {
    const employeeId = this.route.snapshot.paramMap.get('id');
    if (employeeId) {
      this.getEmployeeById(Number(employeeId));
    }
  }

  getEmployeeById(employeeId: number) {
    this.isLoading.set(true);
    this.employeService.getEmployeeById(employeeId).subscribe({
      next: (data) => {
        this.employee.set(data);
        this.getNameInitials(data.fullName);
        this.employeeState.departments().find((dept) => {
          if (dept.departmentId === this.employee()?.departmentId) {
            this.departmentName.set(dept.departmentName);
            this.loadDesignationsByDepartment(dept.departmentId, this.employee()?.designationId);
          }
        });

        this.isLoading.set(false);
      },
      error: () => {
        this.toaster.error('Error fetching employee details');
        this.isLoading.set(false);
      }
    });
  }

  loadDesignationsByDepartment(departmentId: number, designationId?: number) {
    this.employeService.getDesignationsByDepartmentId(departmentId).subscribe({
      next: (designations) => {
        if (designationId) {
          const designation = designations.find(des => des.designationId === designationId);
          if (designation) {
            this.designationName.set(designation.designationName);
          }
        }
      },
      error: () => {
        this.toaster.error('Error fetching designations');
      }
    });
  }

  getNameInitials(fullName: string) {
    if (fullName) {
      const names = fullName.split(' ');
      const initials = names.map(name => name[0]).join('');
      this.nameInitials.set(initials);
    }
  }
}
