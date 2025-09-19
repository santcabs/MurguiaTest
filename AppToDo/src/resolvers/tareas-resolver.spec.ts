import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { tareasResolver } from './tareas-resolver';
import { Tarea } from '../models/tarea';

describe('tareasResolver', () => {
  const executeResolver: ResolveFn<Tarea[]> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => tareasResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
