import { AfterViewInit, ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MessageTargetValue, SocialPlatform, MessageType } from '@core/models/entities/message.models';
import { MESSAGE_TYPES } from '@features/dashboard/constants/message.constants';
import { PLATFORMS } from '@features/dashboard/constants/platforms.constants';

@Component({
    selector: 'app-config',
    imports: [MatCheckboxModule, MatFormFieldModule, MatSelectModule],
    templateUrl: './config.component.html',
    styleUrl: './config.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfigComponent implements AfterViewInit {
    readonly selectionChange = output<MessageTargetValue>();

    readonly platforms = PLATFORMS;

    readonly messageTypes = MESSAGE_TYPES;

    readonly selectedPlatforms = signal<SocialPlatform[]>(['telegram', 'facebook', 'instagram']);
    readonly messageType = signal<MessageType>('post');

    readonly value = computed<MessageTargetValue>(() => ({
        platforms: this.selectedPlatforms(),
        messageType: this.messageType(),
    }));

    readonly selectedLabels = computed(() =>
        this.platforms
            .filter((item) => this.selectedPlatforms().includes(item.id))
            .map((item) => item.label)
            .join(', '),
    );

    readonly selectedMessageTypeLabel = computed(
        () => this.messageTypes.find((item) => item.value === this.messageType())?.label ?? '',
    );

    ngAfterViewInit(): void {
        this.emitValue();
    }

    isSelected(platform: SocialPlatform): boolean {
        return this.selectedPlatforms().includes(platform);
    }

    onPlatformChange(platform: SocialPlatform, checked: boolean): void {
        this.selectedPlatforms.update((current) => {
            if (checked) {
                return current.includes(platform) ? current : [...current, platform];
            }

            return current.filter((item) => item !== platform);
        });

        this.emitValue();
    }

    onMessageTypeChange(type: MessageType): void {
        this.messageType.set(type);
        this.emitValue();
    }

    private emitValue(): void {
        this.selectionChange.emit(this.value());
    }
}
