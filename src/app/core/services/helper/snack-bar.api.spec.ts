import { TestBed } from '@angular/core/testing';

import { SnackBarApi } from './snack-bar.api';

describe('SnackBarApi', () => {
    let service: SnackBarApi;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(SnackBarApi);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
