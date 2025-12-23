import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'trips-tracing',
    loadComponent: () =>
      loadRemoteModule('wt-trips-tracing-mf', './App').then((m) => m.App),
  }
];
