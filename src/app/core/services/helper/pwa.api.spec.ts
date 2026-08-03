import { TestBed } from '@angular/core/testing';

import { PwaApi } from './pwa.api';

describe('PwaApi', () => {
    let service: PwaApi;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(PwaApi);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
