import { Routes } from '@angular/router';
import { DASHBOARD_RC } from '@core/constants/routes.constants';

export const DASHBOARD_ROUTES: Routes = [
    {
        path: DASHBOARD_RC.root,
        loadComponent: () =>
            import('@features/dashboard/pages/dashboard.component/dashboard.component').then(
                (c) => c.DashboardComponent,
            ),
    },
];
