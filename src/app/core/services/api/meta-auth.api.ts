import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
declare global {
    interface Window {
        fbAsyncInit: () => void;
        FB: {
            init: (params: {
                appId: string;
                cookie: boolean;
                xfbml: boolean;
                version: string;
            }) => void;
            login: (
                callback: (response: {
                    authResponse?: {
                        accessToken: string;
                        userID: string;
                        expiresIn: number;
                        signedRequest: string;
                    };
                    status?: string;
                }) => void,
                options?: {
                    scope?: string;
                    return_scopes?: boolean;
                },
            ) => void;
        };
    }
}

@Injectable({
    providedIn: 'root',
})
export class MetaAuthApi {
    private sdkLoaded = false;
    private sdkPromise?: Promise<void>;

    loadSdk(): Promise<void> {
        const appId = environment.metaAppId;
        if (this.sdkLoaded) {
            return Promise.resolve();
        }

        if (this.sdkPromise) {
            return this.sdkPromise;
        }

        this.sdkPromise = new Promise<void>((resolve, reject) => {
            window.fbAsyncInit = () => {
                window.FB.init({
                    appId,
                    cookie: true,
                    xfbml: false,
                    version: 'v22.0',
                });

                this.sdkLoaded = true;
                resolve();
            };

            const existingScript = document.getElementById('facebook-jssdk');
            if (existingScript) {
                return;
            }

            const script = document.createElement('script');
            script.id = 'facebook-jssdk';
            script.src = 'https://connect.facebook.net/en_US/sdk.js';
            script.async = true;
            script.defer = true;
            script.onerror = () => reject(new Error('Failed to load Facebook SDK'));

            document.body.appendChild(script);
        });

        return this.sdkPromise;
    }

    async login(): Promise<string> {
        await this.loadSdk();

        return new Promise<string>((resolve, reject) => {
            window.FB.login(
                (response) => {
                    const accessToken = response.authResponse?.accessToken;

                    if (!accessToken) {
                        reject(new Error('Meta login was cancelled or failed'));
                        return;
                    }

                    resolve(accessToken);
                },
                {
                    scope: 'pages_show_list,pages_read_engagement,pages_manage_posts,instagram_basic,instagram_content_publish',
                    return_scopes: true,
                },
            );
        });
    }
}
