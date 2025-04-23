import { TestBed } from '@angular/core/testing';

import { MenuNavigatorService } from './menu-navigator.service';

describe('MenuNavigatorService', () => {
  let service: MenuNavigatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MenuNavigatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
