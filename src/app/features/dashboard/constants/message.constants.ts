import { SelectItem } from '@core/models/entities/message.models';

export const MESSAGE_TYPES: SelectItem[] = [
    { value: 'post' as const, label: 'Post' },
    { value: 'album' as const, label: 'Album' },
    { value: 'text' as const, label: 'Text' },
];

