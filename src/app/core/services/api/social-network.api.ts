import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@environments/environment';

@Injectable({
    providedIn: 'root',
})
export class SocialNetworkApi {
    private readonly apiUrl = environment.apiUrl;

    private readonly http = inject(HttpClient);

    sendTelegramMessage(text: string, chatId?: string) {
        return this.http.post(`${this.apiUrl}social/telegram/send`, {
            text,
            chatId,
        });
    }

    createTelegramPost(formData: any) {
        return this.http.post(`${this.apiUrl}social/telegram/create-post`, formData);
    }

    createTelegramAlbum(formData: any) {
        return this.http.post(`${this.apiUrl}social/telegram/create-album`, formData);
    }
}
