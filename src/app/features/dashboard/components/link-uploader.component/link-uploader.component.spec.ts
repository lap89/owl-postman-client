import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinkUploaderComponent } from './link-uploader.component';

describe('LinkUploaderComponent', () => {
    let component: LinkUploaderComponent;
    let fixture: ComponentFixture<LinkUploaderComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [LinkUploaderComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(LinkUploaderComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
