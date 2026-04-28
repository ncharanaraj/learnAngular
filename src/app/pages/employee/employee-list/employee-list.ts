import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Employee } from '../../../models/employee';
import { EmployeeService } from '../../../services/employee-service';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Shimmer } from "../../../components/shimmer/shimmer";

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, RouterLink, Shimmer],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {
  employees = signal<Employee[]>([])
  router = inject(Router)
  EmployeeService = inject(EmployeeService)
  isLoading = signal(false);
  toast = inject(ToastrService);

  ngOnInit() {
    this.getAllEmployees();
  }

  getAllEmployees() {
    this.isLoading.set(true);
    this.EmployeeService.getEmployees().subscribe({
      next: (employeesData: Employee[]) => {
        this.employees.set(employeesData);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.toast.error('Error fetching employees.');
      }
    });
  }

  viewEmployee(employeeId: number) {
    this.router.navigate(['/employees/view', employeeId]);
  }

  editEmployee(employeeId: number) {
    this.router.navigate(['/employees/edit', employeeId]);
  }

  deleteEmployee(employeeId: number) {
      if (confirm('Are you sure you want to delete this employee?')) {
        this.EmployeeService.deleteEmployee(employeeId).subscribe({
          next: () => {
            this.toast.success('Employee deleted successfully.');
            this.getAllEmployees();
          },
          error: () => {
            this.toast.error('Error deleting employee.');
          }
        });
      }
  }
  
}
