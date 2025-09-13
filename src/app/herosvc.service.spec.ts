import { TestBed } from '@angular/core/testing';

import { HerosvcService } from './herosvc.service';

describe('HerosvcService', () => {
  let service: HerosvcService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HerosvcService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
