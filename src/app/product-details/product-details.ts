import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../models/product';
import { products } from '../models/data';

@Component({
  selector: 'app-product-details',
  standalone: true,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})

export class ProductDetails {

  product: Product | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    let id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = products.find(p => p.id === id);
  }

  goHome() {
    this.router.navigate(['/home']);
  }

}