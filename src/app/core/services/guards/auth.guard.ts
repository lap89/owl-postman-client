import { inject } from '@angular/core';
import { CanMatchFn, Router, UrlTree } from '@angular/router';
import { AUTH_RC, AUTHORIZED_RC } from '@core/constants/routes.constants';
import { isAuthorized } from '@core/helper/local-storage';

export const canMatchUnauthorized: CanMatchFn = (): boolean | UrlTree => {
    const router = inject(Router);

    return isAuthorized() ? router.createUrlTree([AUTHORIZED_RC.root]) : true;
};

export const canMatchAuthorized: CanMatchFn = (): boolean | UrlTree => {
    const router = inject(Router);

    if (isAuthorized()) return true;

    return router.createUrlTree([AUTH_RC.root]);
};
