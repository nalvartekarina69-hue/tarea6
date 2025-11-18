import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path:'solutions',
     loadComponent:() => import('./pages/solutions/solutions').then(m => m.Solutions)
  },
  {
    path:'services',
     loadComponent:() => import('./pages/services/services').then(m => m.Services)
  },
  {
    path:'',
    redirectTo:'services',
    pathMatch:'full'
  },
  {
    path:'**',
    redirectTo:'services',
    pathMatch:'full'
  }
];
