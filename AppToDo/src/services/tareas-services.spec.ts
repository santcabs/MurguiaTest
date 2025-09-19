import { TestBed } from '@angular/core/testing';

import { TareasServices } from './tareas-services';

describe('TareasServices', () => {
  let service: TareasServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TareasServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
