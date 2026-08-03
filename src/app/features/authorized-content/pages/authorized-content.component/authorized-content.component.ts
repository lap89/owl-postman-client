import { AfterViewInit, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Toolbar } from '@shared/components/toolbar/toolbar';
import { AuthApi } from '@core/services/api/auth.api';
@Component({
    selector: 'app-authorized-content',
    standalone: true,
    imports: [RouterOutlet, Toolbar],
    templateUrl: './authorized-content.component.html',
    styleUrl: './authorized-content.component.scss',
})
export class AuthorizedContentComponent implements AfterViewInit {
    private auth = inject(AuthApi);

    readonly role = this.auth.role;

    ngAfterViewInit(): void {
        this.auth.me().subscribe();
    }
    logout(): void {
        this.auth.logout();
    }

}






