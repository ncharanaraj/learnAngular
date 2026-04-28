import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'employees',
        pathMatch: 'full'
    },
    {
        path: 'employees',
        loadChildren: () => import('./pages/employee/employee-module').then(m => m.EmployeeModule)
    },
];
