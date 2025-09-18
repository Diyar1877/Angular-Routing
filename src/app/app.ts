import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {DashboardHeader} from './dashboard-header/dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DashboardHeader],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('navbar');
}
