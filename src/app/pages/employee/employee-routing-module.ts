import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./employee-list/employee-list').then(m => m.EmployeeList)
  },
  {
    path: 'add',
    loadComponent: () => import('./employee-form/employee-form').then(m => m.EmployeeForm)
  },
  {
    path: 'view/:id',
    loadComponent: () => import('./view-employee/view-employee').then(m => m.ViewEmployee)
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./employee-form/employee-form').then(m => m.EmployeeForm)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EmployeeRoutingModule {}
