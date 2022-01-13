import { TestBed } from '@angular/core/testing';

import { PartCatalogService } from './part-catalog.service';

describe('PartCatalogService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: PartCatalogService = TestBed.get(PartCatalogService);
    expect(service).toBeTruthy();
  });
});
 