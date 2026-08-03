import { AfterViewInit, Component, OnDestroy, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';

import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import List from '@editorjs/list';

type EditorOutput = Awaited<ReturnType<EditorJS['save']>>;

@Component({
    selector: 'app-editor',
    imports: [JsonPipe],
    templateUrl: './editor.html',
    styleUrl: './editor.scss',
})
export class Editor implements AfterViewInit, OnDestroy {
    private editor?: EditorJS;

    readonly data = signal<EditorOutput | null>(null);

    async ngAfterViewInit(): Promise<void> {
        this.editor = new EditorJS({
            holder: 'editorjs',
            autofocus: true,
            placeholder: 'Начни писать что-нибудь...',
            tools: {
                header: {
                    class: Header as any,
                    inlineToolbar: ['link'],
                    config: {
                        placeholder: 'Заголовок',
                        levels: [2, 3, 4],
                        defaultLevel: 2,
                    },
                },
                list: {
                    class: List,
                    inlineToolbar: true,
                },
            },
            data: {
                blocks: [
                    {
                        type: 'header',
                        data: {
                            text: 'Тестовый Editor.js в Angular 21',
                            level: 2,
                        },
                    },
                    {
                        type: 'paragraph',
                        data: {
                            text: 'Это минимальная интеграция Editor.js в standalone-компонент Angular.',
                        },
                    },
                    {
                        type: 'list',
                        data: {
                            style: 'unordered',
                            items: ['Первый пункт', 'Второй пункт', 'Третий пункт'],
                        },
                    },
                ],
            },
            onChange: async () => {
                if (!this.editor) return;
                this.data.set(await this.editor.save());
            },
        });

        await this.editor.isReady;
        this.data.set(await this.editor.save());
    }

    async save(): Promise<void> {
        if (!this.editor) return;

        const output = await this.editor.save();
        this.data.set(output);

        console.log('EDITOR_JS_DATA', output);
    }

    async loadDemo(): Promise<void> {
        if (!this.editor) return;

        await this.editor.blocks.render({
            blocks: [
                {
                    type: 'header',
                    data: {
                        text: 'Новый демо-контент',
                        level: 3,
                    },
                },
                {
                    type: 'paragraph',
                    data: {
                        text: 'Этот контент был подставлен программно.',
                    },
                },
            ],
        });

        this.data.set(await this.editor.save());
    }

    async clear(): Promise<void> {
        if (!this.editor) return;

        this.editor.blocks.clear();
        this.data.set(await this.editor.save());
    }

    async getAllText(): Promise<void> {
        if (!this.editor) return;

        const output = await this.editor.save();

        const plainText = output.blocks
            .map((block) => this.extractTextFromBlock(block))
            .filter(Boolean)
            .join('\n');

        console.log('Весь текст:', plainText);
    }

    private extractTextFromBlock(block: any): string {
        switch (block.type) {
            case 'paragraph':
            case 'header':
                return this.stripHtml(block.data?.text || '');

            case 'list':
                return (block.data?.items || [])
                    .map((item: string) => this.stripHtml(item))
                    .join(', ');

            default:
                return '';
        }
    }

    private stripHtml(value: string): string {
        const div = document.createElement('div');
        div.innerHTML = value;
        return div.textContent?.trim() || '';
    }

    ngOnDestroy(): void {
        this.editor?.destroy();
    }
}
