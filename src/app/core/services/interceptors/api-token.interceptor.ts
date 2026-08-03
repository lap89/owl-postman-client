import {
    HttpErrorResponse,
    HttpEvent,
    HttpHandlerFn,
    HttpInterceptorFn,
    HttpRequest,
    HttpStatusCode,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, Observable, switchMap, throwError } from 'rxjs';
import { AuthApi } from '@core/services/api/auth.api';
import {
    ACCESS_TOKEN_KEY,
    getKey,
    setKey,
} from '@core/helper/local-storage';

export const apiTokenInterceptor: HttpInterceptorFn = (req, next) => {
    const authApi = inject(AuthApi);
    const token = getKey(ACCESS_TOKEN_KEY);

    const request = token ? addAccessToken(req, token) : req;

    return next(request).pipe(
        catchError((error: HttpErrorResponse) =>
            handleApiError(error, request, authApi),
        ),
    );
};

function handleApiError(
    error: HttpErrorResponse,
    request: HttpRequest<unknown>,
    authApi: AuthApi,
): Observable<HttpEvent<unknown>> {
    console.log(error.status === HttpStatusCode.Unauthorized);
    if (error.status === HttpStatusCode.Unauthorized) {
        authApi.logout();
    }

    return throwError(() => error);
}

function addAccessToken(
    request: HttpRequest<unknown>,
    token: string,
): HttpRequest<unknown> {
    return request.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`,
        },
    });
}
