import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserRole } from '@core/models/entities/user.models';
@Component({
    selector: 'app-toolbar',
    imports: [MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, RouterLink, RouterLinkActive],
    templateUrl: './toolbar.html',
    styleUrl: './toolbar.scss',
})
export class Toolbar {
    readonly role: InputSignal<string | null> = input.required();

    logout: OutputEmitterRef<void> = output();

    readonly UserRole = UserRole;

}
