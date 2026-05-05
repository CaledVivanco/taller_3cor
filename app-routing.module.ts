import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'deals',
    loadChildren: () => import('./pages/deals/deals.module').then(m => m.DealsPageModule)
  },
  {
    path: 'favorites',
    loadChildren: () => import('./pages/favorites/favorites.module').then(m => m.FavoritesPageModule)
  },
  {
    path: 'deal-detail',
    loadChildren: () => import('./pages/deal-detail/deal-detail.module').then( m => m.DealDetailPageModule)
  },
  {
  path: 'login',
  loadChildren: () => import('./pages/login/login.module').then(m => m.LoginPageModule)
},
  {
  path: 'register',
  loadChildren: () =>import('./pages/register/register.module').then(m => m.RegisterPageModule)
},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}