import { Component, DestroyRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { AuthApi } from '@core/services/api/auth.api';
import { catchError, finalize, of, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ACCESS_TOKEN_KEY, setKey } from '@core/helper/local-storage';

@Component({
    selector: 'app-sign-in',
    standalone: true,
    imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
    templateUrl: './sign-in.component.html',
    styleUrl: './sign-in.component.scss',
})
export class SignInComponent {
    protected form: FormGroup;

    constructor(
        private formBuilder: FormBuilder,
        private router: Router,
        private authApi: AuthApi,
        private destroyRef: DestroyRef,
    ) {
        this.form = this.createForm();
    }

    onSubmit(): void {
        this.authApi
            .login(this.form.getRawValue())
            .pipe(
                tap((res) => {
                    setKey(ACCESS_TOKEN_KEY, res.token);
                }),
                finalize(() => {
                    this.router.navigate(['/']);
                }),
                catchError(() => {
                    console.log('Error login');
                    return of(null);
                }),
                takeUntilDestroyed(this.destroyRef),
            )
            .subscribe();
        console.log(this.form.getRawValue());
    }

    private createForm(): FormGroup {
        return this.formBuilder.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required],
        });
    }
}
