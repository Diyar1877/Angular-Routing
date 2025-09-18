import { Routes } from '@angular/router';
import {Shop} from './shop/shop';
import {ShopAbout} from './shop-about/shop-about';
import {ShopContact} from './shop-contact/shop-contact';
import {ShopDashboard} from './shop-dashboard/shop-dashboard';


export const SHOP_ROUTES: Routes = [
  {
    path: '',
    component: Shop, // die Hülle
    children: [
      { path: '', component: ShopDashboard },  // /shop
      { path: 'about', component: ShopAbout }, // /shop/about
      { path: 'contact', component: ShopContact } // /shop/contact
      // { path: 'home', component: ShopHome } // falls du Home extra willst
    ]
  }
];
