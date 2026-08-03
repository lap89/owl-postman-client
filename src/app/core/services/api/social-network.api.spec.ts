import { TestBed } from '@angular/core/testing';

import { SocialNetworkApi } from './social-network.api';

describe('SocialNetworkApi', () => {
    let service: SocialNetworkApi;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(SocialNetworkApi);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
