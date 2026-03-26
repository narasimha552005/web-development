import { TestBed } from '@angular/core/testing';

import { InsightEngine } from './insight-engine';

describe('InsightEngine', () => {
  let service: InsightEngine;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InsightEngine);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
