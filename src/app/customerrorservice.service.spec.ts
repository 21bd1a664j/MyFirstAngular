import { TestBed } from '@angular/core/testing';

import { CustomerrorserviceService } from './customerrorservice.service';

describe('CustomerrorserviceService', () => {
  let service: CustomerrorserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomerrorserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
