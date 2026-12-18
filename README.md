# Employee directory · Angular

An Angular and TypeScript practice application for browsing employee records, viewing details and maintaining department and designation selections.

## Explore the implementation

- [Routing](src/app/app.routes.ts) lazy-loads the employee module. The [feature routes](src/app/pages/employee/employee-routing-module.ts) load individual views on demand.
- [Employee form](src/app/pages/employee/employee-form/employee-form.ts) uses reactive forms, validators and signals to handle both add and edit modes.
- [Employee state](src/app/services/employee-state.ts) shares department data. [Employee service](src/app/services/employee-service.ts) keeps HTTP calls separate from the views.

## Run locally

Use a current Node.js LTS release and npm.

```sh
npm ci
npm start
```

Open http://localhost:4200/employees. The default [environment](src/environments/environment.development.ts) targets an external demo API. Availability and data depend on that service. Use synthetic data and an isolated API for write tests.

## Review and test

Open a profile at `/employees/view/:id`, then compare `/employees/add` and `/employees/edit/:id` to see how the form handles initial values. Check required fields and department-dependent designations before submitting.

Run `npm test` for the configured Angular test runner and `npm run build` for a production build.
