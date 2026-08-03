import { Routes } from '@angular/router';
import { AUTH_RC } from '@core/constants/routes.constants';
import { canMatchUnauthorized } from '@core/services/guards/auth.guard';

export const AUTH_ROUTES: Routes = [
    // {
    //     path: AUTH_RC.root,
    //     loadComponent: () =>
    //         import('@features/auth/pages/auth.component/auth.component').then(
    //             (c) => c.AuthComponent
    //         ),
    //     children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: AUTH_RC.children.signIn,
            },
            {
                path: AUTH_RC.children.signIn,
                loadComponent: () =>
                    import(
                        '@features/auth/components/sign-in.component/sign-in.component'
                    ).then((c) => c.SignInComponent),
                data: {
                    title: 'Sign In',
                },
            },
        // ],
        // canMatch: [canMatchUnauthorized],
    // },
];
