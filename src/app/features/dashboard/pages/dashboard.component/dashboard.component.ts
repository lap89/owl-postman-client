import { Component, inject, signal, WritableSignal, OnInit } from '@angular/core';
import { LinkUploaderComponent } from '@features/dashboard/components/link-uploader.component/link-uploader.component';
import { ConfigComponent } from '@features/dashboard/components/config.component/config.component';
import { UploaderComponent } from '@features/dashboard/components/uploader.component/uploader.component';

import { MatButtonModule } from '@angular/material/button';
import { BreakpointApi } from '@core/services/helper/breakpoint.api';
import { SocialNetworkApi } from '@core/services/api/social-network.api';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MessageTargetValue, Network } from '@core/models/entities/message.models';
import { MetaAuthApi } from '@core/services/api/meta-auth.api';
import { MatCheckboxModule } from '@angular/material/checkbox';
@Component({
    selector: 'app-dashboard',
    imports: [
        UploaderComponent,
        MatButtonModule,
        LinkUploaderComponent,
        ReactiveFormsModule,
        ConfigComponent,
        MatCheckboxModule,
    ],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
    readonly breakpointApi = inject(BreakpointApi);
    readonly socialNetworkApi = inject(SocialNetworkApi);
    readonly metaAuthApi = inject(MetaAuthApi);

    readonly form = new FormGroup({
        mediaFiles: new FormControl<File[]>([], { nonNullable: true }),
        links: new FormControl<string[]>([], { nonNullable: true }),
        isButtons: new FormControl<boolean>(false, { nonNullable: true }),
    });

    messageValue: WritableSignal<MessageTargetValue | null> = signal<MessageTargetValue | null>(
        null,
    );

    isMobile = this.breakpointApi.isMobile;

    ngOnInit(): void {
        // this.metaAuthApi.login().then((res) => console.log(res));
    }

    onSelectionChange(value: MessageTargetValue): void {
        this.messageValue.set(value);
    }

    send(value: string): void {
        console.log(value);
        this.socialNetworkApi.sendTelegramMessage(value).subscribe((res) => console.log(res));
    }

    create(value: string): void {
        const network = this.messageValue()?.platforms;
        if (!network || !network.length) {
            console.log('choose network');
            return;
        }
        if (network.includes(Network.Telegram)) {
            this.telegram(value);
            console.log(this.form.getRawValue());
        }
    }

    private telegram(value: string): void {
        const form = this.form.getRawValue();
        const formData = new FormData();
        if (value) {
            formData.append('text', value);
        }

        if (form.links.length) {
            formData.append('imageUrls', JSON.stringify(form.links));
        }

        this.form.getRawValue().mediaFiles.forEach((file) => {
            if (file.type.startsWith('video/')) {
                formData.append('videos', file, file.name);
                return;
            }

            formData.append('images', file, file.name);
        });

        formData.append('imageUrls', JSON.stringify(this.form.getRawValue().links));

        if (form.isButtons) {
            this.addTelegramButtons(formData);
        }

        this.socialNetworkApi.createTelegramPost(formData).subscribe({
            next: (res) => console.log(res),
            error: (err) => console.error(err),
        });
    }

    private addTelegramButtons(formData: FormData) {
        formData.append(
            'buttons',
            JSON.stringify([
                [
                    {
                        text: 'Instagram',
                        url: 'https://www.instagram.com/drinking_owl?igsh=MTJ3dHI5NTV6Zmp0dw==',
                    },
                ],
                [{ text: 'Facebook', url: 'https://www.facebook.com/share/1NEdmDGp11/' }],
                [{ text: 'Ми тут!', url: 'https://maps.app.goo.gl/mB5Rnx6KoAshMRmNA' }],
                [{ text: 'Коментувати', url: 'https://t.me/Drinking_OWL_Chat' }],
                [
                    {
                        text: 'меню',
                        url: 'https://menu.ps.me/TOAkIOxvic4?fbclid=PAb21jcAQ9zJJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAacLHd6t8Tdfjy1BejJSKoz_fEagfCh6j6pkmvNSLvkZHvfgQGB2s6m32aDsGw_aem_tTXEEDJHz5KZBnHuvmgeCA',
                    },
                ],
            ]),
        );
    }
}
