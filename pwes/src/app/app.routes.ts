import { Routes } from '@angular/router';

export const routes: Routes = [
     {
    path: 'estudiantes',
    loadChildren: () =>
      import('./Estudiantes/estudiantes.routes')
        .then(m => m.ESTUDIANTES_ROUTES)
  }
];
