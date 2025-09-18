import { Routes } from '@angular/router';
import { Admin } from './admin/admin';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { Users } from './users/users';
import {SettingsAdmin} from './settings/settings';
import {NotFound} from './not-found/not-found';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: Admin,
    children: [
      { path: '', component: AdminDashboard },
      { path: 'users', component: Users },
      { path: 'settings', component: SettingsAdmin },
      { path: '**', component: NotFound },
    ]
  }
];
