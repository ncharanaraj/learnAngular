export interface Department {
    departmentId: number;
    departmentName: string;
}

export interface Designation {
    designationId: number;
    designationName: string;
    departmentId: number;
}
