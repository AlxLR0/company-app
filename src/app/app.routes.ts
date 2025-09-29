import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./modules/admin/layout/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
        children: [
            {
                path: '',
                loadComponent: () => import('./modules/admin/pages/summary/summary.component').then(m => m.SummaryComponent)
            },
            {
                path: 'projects',
                loadComponent: () => import('./modules/admin/pages/projects/projects.component').then(m => m.ProjectsComponent)
            }
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];
