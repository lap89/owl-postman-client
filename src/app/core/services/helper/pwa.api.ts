import { inject, Injectable } from '@angular/core';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { filter } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class PwaApi {
    private swUpdate = inject(SwUpdate);

    init(): void {
        if (!this.swUpdate.isEnabled) return;

        this.swUpdate.versionUpdates
            .pipe(filter((event): event is VersionReadyEvent => event.type === 'VERSION_READY'))
            .subscribe(() => {
                const shouldReload = confirm('Доступна новая версия приложения. Обновить?');
                if (shouldReload) {
                    window.location.reload();
                }
            });
    }
}
