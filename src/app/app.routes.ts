import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
// import { Products } from './products/products';
import { Settings } from './settings/settings';
import { Pages } from './pages/pages';
import {NotFound} from './not-found/not-found';


export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  {
    path: 'products',
    loadComponent: () =>
      import('./products/products').then(m => m.Products)
  },
  // 👇 Admin-Bereich wird nur geladen, wenn /admin aufgerufen wird
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },
  {
    path: 'shop',
    loadChildren: () =>
      import('./shop/shop.routes').then(m => m.SHOP_ROUTES)
  },
  { path: 'settings', component: Settings },
  { path: 'pages', component: Pages },
  { path: '**', component: NotFound },
];
