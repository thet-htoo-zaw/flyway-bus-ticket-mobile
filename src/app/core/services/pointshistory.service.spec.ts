import { TestBed } from '@angular/core/testing';

import { PointshistoryService } from './pointshistory.service';

describe('PointshistoryService', () => {
  let service: PointshistoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PointshistoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
