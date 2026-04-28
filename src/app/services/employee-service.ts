import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee';
import { Department, Designation } from '../models/department';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private http = inject(HttpClient);
  private Url = `${environment.apiUrl}/EmployeeApp`;

  createEmployee(employeeData: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.Url}/CreateEmployee`, employeeData);
  }

  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.Url}/GetEmployees`);
  }

  getEmployeeById(employeeId: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.Url}/${employeeId}`);
  }

  updateEmployee(employeeId: number, employeeData: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.Url}/UpdateEmployee`, employeeData, {
      params: { id: employeeId },
    });
  }

  deleteEmployee(employeeId: number): Observable<void> {
    return this.http.delete<void>(`${this.Url}/DeleteEmployee`, {
      params: { id: employeeId }
    });
  }

  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.Url}/GetDepartments`);
  }

  getDesignationsByDepartmentId(departmentId: number): Observable<Designation[]> {
    return this.http.get<Designation[]>(`${this.Url}/GetDesignationsByDeptId`, {
      params: { deptId: departmentId }
    });
  }
}
