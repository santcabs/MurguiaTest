import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { TareasServices } from '../services/tareas-services';
import { catchError, map, of } from 'rxjs';
import { Tarea } from '../models/tarea';

export const tareasResolver: ResolveFn<Tarea[]> = (route, state) => {
  const tareasService = inject(TareasServices);
  return tareasService.obtenerTareas().pipe(
    map(res => res.data ?? []),
    catchError(() => of([]))
  );
};
