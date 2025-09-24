import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Sedes } from './sedes/sedes';
import { Blog } from './blog/blog';
import { VisitaGuiada } from './visita-guiada/visita-guiada';
import { CharlasDigitales } from './charlas-digitales/charlas-digitales';
import { NuestrosPilares } from './nuestros-pilares/nuestros-pilares';
import { PerfilSalida } from './perfil-salida/perfil-salida';
import { Inicial } from './presencial/inicial/inicial';
import { Primaria } from './presencial/primaria/primaria';
import { Secundaria } from './presencial/secundaria/secundaria';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'sedes', component: Sedes },
  { path: 'blog', component: Blog },
  { path: 'visita-guiada', component: VisitaGuiada },
  { path: 'charlas-digitales', component: CharlasDigitales },
  { path: 'pilares', component: NuestrosPilares },
  { path: 'perfil-salida', component: PerfilSalida },
  { path: 'presencial/inicial', component: Inicial },
  { path: 'presencial/primaria', component: Primaria },
  { path: 'presencial/secundaria', component: Secundaria },
];