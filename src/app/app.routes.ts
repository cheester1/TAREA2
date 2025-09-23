import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Sedes } from './sedes/sedes';
import { Blog } from './blog/blog'; // Asegúrate de que existe este componente
import { VisitaGuiada } from './visita-guiada/visita-guiada'; // Asegúrate de que existe este componente

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'sedes', component: Sedes },
  { path: 'blog', component: Blog },
  { path: 'visita-guiada', component: VisitaGuiada },
];
