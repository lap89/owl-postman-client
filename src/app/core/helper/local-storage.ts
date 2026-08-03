export const ACCESS_TOKEN_KEY: string = 'access_token';

export function isAuthorized(): boolean {
    return !!getAccessToken();
}

function getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getKey(key: string): string | null {
   return localStorage.getItem(key);
}

export function setKey(key: string, value: string): void {
    localStorage.setItem(key, value);
}

export function deleteKey(key: string): void {
    localStorage.removeItem(key);
}
