export type SocialPlatform = 'facebook' | 'telegram' | 'instagram';
export type MessageType = 'post' | 'album' | 'text';

export interface PlatformItem {
    id: SocialPlatform;
    label: string;
    icon: string;
}

export interface MessageTargetValue {
    platforms: SocialPlatform[];
    messageType: MessageType;
}

export interface SelectItem {
    value: string;
    label: string;
}

export enum Network {
    Telegram = 'telegram',
    Facebook = 'facebook',
    Instagram = 'instagram',
}