import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {RouterLink, RouterOutlet} from '@angular/router';
@Component({
  selector: 'app-products',
  imports: [
    RouterLink, RouterOutlet
  ],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

}
