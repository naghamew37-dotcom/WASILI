import { Component, Input } from '@angular/core';
import { products } from '../../models/data';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})

export class Products {

  @Input()
  category: string = 'All';

  get visibleProducts() {

    if (this.category === 'All') {

      return products;

    }

    return products.filter(
      product => product.category === this.category
    );

  }

}