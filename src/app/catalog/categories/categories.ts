import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [],
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})

export class Categories {

  categories: string[] = [
    'All',
    'Burgers',
    'Italian',
    'Salads',
    'Sides',
    'Chicken',
    'Sushi',
    'Sandwiches',
    'Seafood',
    'Desserts',
    'Drinks'
  ];

  selected = 'All';

  @Output()
  categoryChange = new EventEmitter<string>();

  select(name: string) {

    this.selected = name;

    this.categoryChange.emit(name);

  }

}