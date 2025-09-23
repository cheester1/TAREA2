import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Sedes } from './sedes/sedes';
// Otros imports...

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'sedes', component: Sedes },
  // Otras rutas
];
