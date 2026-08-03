import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { SignInPayload, SignInResponse } from '@core/models/entities/auth.models';
import { environment } from '@environments/environment';
import { catchError, finalize, map, Observable, of, tap } from 'rxjs';
import { Router } from '@angular/router';
import { AUTH_RC } from '@core/constants/routes.constants';
import { deleteKey, isAuthorized } from '@core/helper/local-storage';
import { User, UserResponse } from '@core/models/entities/user.models';

const ACCESS_TOKEN_KEY = 'access_token';

const key = 'auth/';

@Injectable({
    providedIn: 'root',
})
export class AuthApi {
    private readonly apiUrl = environment.apiUrl;

    private readonly http = inject(HttpClient);
    private readonly router = inject(Router);

    user: WritableSignal<User | null> = signal(null);

    role: Signal<string | null> = computed(() => this.user()?.role ?? null);

    login(payload: SignInPayload): Observable<SignInResponse> {
        return this.http.post<SignInResponse>(`${this.apiUrl}${key}login`, payload);
    }

    logout(): void {
        if (!isAuthorized()) return;
        this.http
            .post<SignInResponse>(`${this.apiUrl}${key}logout`, {})
            .pipe(
                map(() => true),
                catchError((err) => {
                    console.log('Failed to logout', err);
                    this.toSignIn();
                    return of(false);
                }),
                finalize(() => this.toSignIn()),
            )
            .subscribe();
    }

    me(): Observable<UserResponse> {
        return this.http
            .get<UserResponse>(`${this.apiUrl}${key}me`)
            .pipe(tap((res) => this.user.set(res?.user ?? null)));
    }

    toSignIn(): void {
        deleteKey(ACCESS_TOKEN_KEY);
        this.router.navigate([AUTH_RC.root]);
    }
}
