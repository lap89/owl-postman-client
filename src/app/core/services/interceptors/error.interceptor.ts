import { inject } from '@angular/core';
import {
    HttpErrorResponse,
    HttpEvent,
    HttpHandlerFn,
    HttpInterceptorFn,
    HttpRequest,
    HttpStatusCode,
} from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { SnackBarApi } from '../helper/snack-bar.api';

export const errorInterceptor: HttpInterceptorFn = (
    request: HttpRequest<unknown>,
    next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> => {
    const snackbarApi = inject(SnackBarApi);

    return next(request).pipe(
        catchError((error: HttpErrorResponse) => handleApiError(error, snackbarApi)),
    );
};

function handleApiError(error: HttpErrorResponse, snackbarApi: SnackBarApi): Observable<never> {
    console.log('step 1 error', error);
    if (
        [
            HttpStatusCode.Unauthorized,
            HttpStatusCode.NotFound,
            HttpStatusCode.BadRequest,
            HttpStatusCode.Forbidden,
            HttpStatusCode.PayloadTooLarge,
            HttpStatusCode.Conflict,
            HttpStatusCode.UnprocessableEntity,
            HttpStatusCode.InternalServerError,
            HttpStatusCode.GatewayTimeout,
        ].includes(error.status)
    ) {
        console.log('step 2 error');
        showErrorMessage(error, snackbarApi);
    }

    return throwError(() => error);
}

function showErrorMessage(error: HttpErrorResponse, snackbarApi: SnackBarApi): void {
    const errorMessage = getErrorMessage(error);
    snackbarApi.failure(errorMessage);
}

function getErrorMessage(error: HttpErrorResponse): string {
    const errors = error.error?.errors;

    const message = Object.values(errors ?? {})
        .flatMap((value) => (Array.isArray(value) ? value : []))
        .join(', ');

    if (message) {
        return message;
    }

    if (typeof error.error?.message === 'string') {
        return error.error.message;
    }

    if (error.message) {
        return error.message;
    }

    return error?.statusText || 'Unknown error';
}
