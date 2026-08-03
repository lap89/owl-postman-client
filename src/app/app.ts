import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PwaApi } from '@core/services/helper/pwa.api';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet],
    templateUrl: './app.html',
    styleUrl: './app.scss',
})
export class App {
    constructor(private pwaApi: PwaApi) {
        this.pwaApi.init();
    }
}
