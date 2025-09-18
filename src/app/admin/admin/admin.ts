import { Component } from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {SettingsAdmin} from '../settings/settings';


@Component({
  selector: 'app-admin',
  imports: [
    RouterOutlet,
    SettingsAdmin,
    RouterLink

  ],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {

}
