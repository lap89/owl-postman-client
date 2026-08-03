import { TestBed } from '@angular/core/testing';

import { BreakpointApi } from './breakpoint.api';

describe('BreakpointApi', () => {
    let service: BreakpointApi;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(BreakpointApi);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
