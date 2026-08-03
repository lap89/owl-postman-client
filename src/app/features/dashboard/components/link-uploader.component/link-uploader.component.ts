import {
  ChangeDetectionStrategy,
  Component,
  forwardRef,
  input,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

type ImageItem = {
  id: string;
  url: string;
  isBroken: boolean;
};

@Component({
    selector: 'app-link-uploader',
    imports: [],
    templateUrl: './link-uploader.component.html',
    styleUrl: './link-uploader.component.scss',
    standalone: true,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => LinkUploaderComponent),
            multi: true,
        },
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinkUploaderComponent implements ControlValueAccessor {
  readonly placeholder = input('Paste an image link');
  readonly maxItems = input(20);

  readonly draftUrl = signal('');
  readonly items = signal<ImageItem[]>([]);
  readonly disabled = signal(false);
  readonly error = signal<string | null>(null);

  private onChange: (value: string[]) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string[] | null): void {
    const urls = value ?? [];

    this.items.set(
      urls.map((url, index) => ({
        id: this.createId(url, index),
        url,
        isBroken: false,
      })),
    );

    this.error.set(null);
  }

  registerOnChange(fn: (value: string[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.draftUrl.set(value);
  }

  onEnter(event: Event): void {
    event.preventDefault();
    this.addUrl();
  }

  addUrl(): void {
    const rawUrl = this.draftUrl().trim();

    this.onTouched();
    this.error.set(null);

    if (!rawUrl) {
      this.error.set('Paste an image link.');
      return;
    }

    if (!this.isValidUrl(rawUrl)) {
      this.error.set('Invalid link.');
      return;
    }

    const current = this.items();

    if (current.some(item => item.url === rawUrl)) {
      this.error.set('This link has already been added.');
      return;
    }

    if (current.length >= this.maxItems()) {
      this.error.set(`Maximum ${this.maxItems()} links.`);
      return;
    }

    const nextItems: ImageItem[] = [
      ...current,
      {
        id: this.createId(rawUrl, current.length),
        url: rawUrl,
        isBroken: false,
      },
    ];

    this.items.set(nextItems);
    this.draftUrl.set('');
    this.emitValue();
  }

  removeUrl(index: number): void {
    const nextItems = this.items().filter((_, i) => i !== index);

    this.items.set(nextItems);
    this.error.set(null);
    this.emitValue();
    this.onTouched();
  }

  onImageError(id: string): void {
    this.items.update(items =>
      items.map(item =>
        item.id === id
          ? { ...item, isBroken: true }
          : item,
      ),
    );
  }

  private emitValue(): void {
    this.onChange(this.items().map(item => item.url));
  }

  private isValidUrl(value: string): boolean {
    try {
      const url = new URL(value);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  }

  private createId(url: string, index: number): string {
    return `${url}__${index}`;
  }
}
