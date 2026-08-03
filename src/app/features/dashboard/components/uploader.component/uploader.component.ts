import {
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    OnDestroy,
    ViewChild,
    computed,
    forwardRef,
    input,
    signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

type UploadKind = 'image' | 'video';
type UploadMode = UploadKind | 'media';

type FilePreview = {
    id: string;
    file: File;
    url: string;
    kind: UploadKind;
};

@Component({
    selector: 'app-uploader',
    imports: [],
    templateUrl: './uploader.component.html',
    styleUrl: './uploader.component.scss',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => UploaderComponent),
            multi: true,
        },
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UploaderComponent implements ControlValueAccessor, OnDestroy {
    @ViewChild('fileInput', { static: false })
    private fileInput?: ElementRef<HTMLInputElement>;

    readonly mediaType = input<UploadMode>('media');
    readonly accept = input<string | null>(null);
    readonly multiple = input(true);
    readonly maxFiles = input(10);
    readonly maxFileSizeMb = input(5);
    readonly buttonText = input<string | null>(null);
    readonly emptyStateText = input<string | null>(null);

    readonly files = signal<File[]>([]);
    readonly previews = signal<FilePreview[]>([]);
    readonly error = signal<string | null>(null);
    readonly disabled = signal(false);

    readonly resolvedAccept = computed(() => {
        if (this.accept()) {
            return this.accept();
        }

        if (this.mediaType() === 'media') {
            return 'image/*,video/*';
        }

        return `${this.mediaType()}/*`;
    });
    readonly resolvedButtonText = computed(
        () => this.buttonText() ?? `Select ${this.getMediaLabel(this.multiple())}`,
    );
    readonly resolvedEmptyStateText = computed(
        () => this.emptyStateText() ?? `No ${this.getMediaLabel(this.multiple())} selected yet`,
    );

    private onChange: (value: File[]) => void = () => {};
    private onTouched: () => void = () => {};
    private previewBuildId = 0;

    writeValue(value: File[] | null): void {
        const nextFiles = [...(value ?? [])];
        this.files.set(nextFiles);
        this.error.set(null);
        void this.rebuildPreviews(nextFiles);
    }

    registerOnChange(fn: (value: File[]) => void): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: () => void): void {
        this.onTouched = fn;
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled.set(isDisabled);
    }

    openFileDialog(): void {
        if (this.disabled()) {
            return;
        }

        this.fileInput?.nativeElement.click();
    }

    async onFilesSelected(event: Event): Promise<void> {
        const input = event.target as HTMLInputElement;
        const selectedFiles = Array.from(input.files ?? []);

        if (!selectedFiles.length) {
            return;
        }

        this.onTouched();
        this.error.set(null);

        const allowedFiles = selectedFiles.filter((file) => this.isAllowedFile(file));
        const maxBytes = this.maxFileSizeMb() * 1024 * 1024;
        const validBySize = allowedFiles.filter((file) => file.size <= maxBytes);

        const messages: string[] = [];

        if (allowedFiles.length !== selectedFiles.length) {
            messages.push(`Only ${this.getAllowedTypesLabel()} files are allowed.`);
        }

        if (validBySize.length !== allowedFiles.length) {
            messages.push(`Some files exceed ${this.maxFileSizeMb()} MB.`);
        }

        const merged = this.multiple()
            ? this.mergeUniqueFiles([...this.files(), ...validBySize])
            : validBySize.slice(0, 1);

        let nextFiles = merged;

        if (merged.length > this.maxFiles()) {
            nextFiles = merged.slice(0, this.maxFiles());
            messages.push(`Maximum ${this.maxFiles()} files.`);
        }

        this.files.set(nextFiles);
        this.error.set(messages.length ? messages.join(' ') : null);

        await this.rebuildPreviews(nextFiles);
        this.onChange([...nextFiles]);

        input.value = '';
    }

    async removeFile(index: number): Promise<void> {
        const nextFiles = this.files().filter((_, i) => i !== index);

        this.files.set(nextFiles);
        this.error.set(null);

        await this.rebuildPreviews(nextFiles);
        this.onChange([...nextFiles]);
        this.onTouched();
    }

    formatBytes(bytes: number): string {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }

    ngOnDestroy(): void {
        this.clearPreviewUrls(this.previews());
    }

    private async rebuildPreviews(files: File[]): Promise<void> {
        const buildId = ++this.previewBuildId;
        const previousPreviews = this.previews();

        const nextPreviews: FilePreview[] = files.map((file) => ({
            id: this.getFileId(file),
            file,
            url: URL.createObjectURL(file),
            kind: this.getFileKind(file),
        }));

        if (buildId !== this.previewBuildId) {
            this.clearPreviewUrls(nextPreviews);
            return;
        }

        this.previews.set(nextPreviews);
        this.clearPreviewUrls(previousPreviews);
    }

    private isAllowedFile(file: File): boolean {
        if (this.mediaType() === 'media') {
            return file.type.startsWith('image/') || file.type.startsWith('video/');
        }

        return file.type.startsWith(`${this.mediaType()}/`);
    }

    private getFileKind(file: File): UploadKind {
        return file.type.startsWith('video/') ? 'video' : 'image';
    }

    private getMediaLabel(plural: boolean): string {
        if (this.mediaType() === 'media') {
            return plural ? 'media files' : 'media file';
        }

        if (this.mediaType() === 'video') {
            return plural ? 'videos' : 'video';
        }

        return plural ? 'images' : 'image';
    }

    private getAllowedTypesLabel(): string {
        if (this.mediaType() === 'media') {
            return 'image and video';
        }

        return this.mediaType();
    }

    private mergeUniqueFiles(files: File[]): File[] {
        const map = new Map<string, File>();

        for (const file of files) {
            map.set(this.getFileId(file), file);
        }

        return Array.from(map.values());
    }

    private getFileId(file: File): string {
        return `${file.name}_${file.size}_${file.lastModified}`;
    }

    private clearPreviewUrls(previews: FilePreview[]): void {
        for (const preview of previews) {
            URL.revokeObjectURL(preview.url);
        }
    }
}
