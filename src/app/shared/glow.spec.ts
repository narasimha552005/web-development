import { TestBed } from '@angular/core/testing';

import { Glow } from './glow';

describe('Glow', () => {
  let service: Glow;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Glow);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
