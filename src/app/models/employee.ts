export interface Employee {
  employeeId: number;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dateOfJoining: string;
  employeeType: string;
  salary: number;
  departmentName: string;
  designationName: string;
  departmentId?: number;
  designationId?: number;
}
