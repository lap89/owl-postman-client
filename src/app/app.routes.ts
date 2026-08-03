import { Routes } from '@angular/router';
import { AUTH_RC, AUTHORIZED_RC } from '@core/constants/routes.constants';
import { canMatchAuthorized, canMatchUnauthorized } from '@core/services/guards/auth.guard';
import { AUTH_ROUTES } from '@features/auth/auth.routes';
import { DASHBOARD_ROUTES } from '@features/dashboard/dashboard.routes';
import { USERS_ROUTES } from '@features/users/users.routes';

export const routes: Routes = [
    {
        path: AUTH_RC.root,
        loadComponent: () =>
            import('@features/auth/pages/auth.component/auth.component').then(
                (c) => c.AuthComponent,
            ),
        children: [...AUTH_ROUTES],
        canMatch: [canMatchUnauthorized],
    },
    {
        path: AUTHORIZED_RC.root,
        loadComponent: () =>
            import('@features/authorized-content/pages/authorized-content.component/authorized-content.component').then(
                (m) => m.AuthorizedContentComponent,
            ),
        canMatch: [canMatchAuthorized],
        children: [
            { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
            ...DASHBOARD_ROUTES,
            ...USERS_ROUTES,
        ],
    },
    { path: '**', redirectTo: '/dashboard', pathMatch: 'full' },
];
