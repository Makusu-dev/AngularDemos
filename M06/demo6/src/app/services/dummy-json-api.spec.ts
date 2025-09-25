import { TestBed } from '@angular/core/testing';

import { DummyJsonApi } from './dummy-json-api';

describe('DummyJsonApi', () => {
  let service: DummyJsonApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DummyJsonApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
