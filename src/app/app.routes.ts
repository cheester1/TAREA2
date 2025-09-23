import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Sedes } from './sedes/sedes';
import { VisitaGuiada } from './visita-guiada/visita-guiada';
import { Blog } from './blog/blog';
// Otros imports...

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, // Ruta raíz redirige a 'home'
  { path: 'home', component: Home },
  { path: 'sedes', component: Sedes },
  { path: 'home', component: VisitaGuiada },
  { path: 'sedes', component: Blog },
  // Otras rutas
];
