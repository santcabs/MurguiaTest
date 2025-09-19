import { Routes } from '@angular/router';
import { Tareas } from './components/tareas/tareas';
import { tareasResolver } from '../resolvers/tareas-resolver';

export const routes: Routes = [
    {
        path: '',
        component: Tareas,
        resolve: {
            tareas: tareasResolver
        }
    }
];
