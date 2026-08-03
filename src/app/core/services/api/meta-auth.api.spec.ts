import { TestBed } from '@angular/core/testing';

import { MetaAuthApi } from './meta-auth.api';

describe('MetaAuthApi', () => {
    let service: MetaAuthApi;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(MetaAuthApi);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
