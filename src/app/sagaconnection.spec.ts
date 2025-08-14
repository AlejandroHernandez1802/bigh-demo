import { TestBed } from '@angular/core/testing';

import { Sagaconnection } from './sagaconnection';

describe('Sagaconnection', () => {
  let service: Sagaconnection;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Sagaconnection);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
