import { TestBed } from '@angular/core/testing';

import { RedeemedcouponService } from './redeemedcoupon.service';

describe('RedeemedcouponService', () => {
  let service: RedeemedcouponService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RedeemedcouponService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
