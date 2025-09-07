import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { Forecast } from './Components/forecast/forecast';
import { NotFound } from './Components/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'forecast', component: Forecast },
  { path: '**', component: NotFound }
];

