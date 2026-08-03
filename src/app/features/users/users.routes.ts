import { Routes } from '@angular/router';
import { USERS_RC } from '@core/constants/routes.constants';

export const USERS_ROUTES: Routes = [
    {
        path: USERS_RC.root,
        loadComponent: () =>
            import('@features/users/pages/users.component/users.component').then(
                (c) => c.UsersComponent,
            ),
    },
];
