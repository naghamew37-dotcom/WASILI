import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [

  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: Home },

  { path: 'about', component: About },

  { path: 'product/:id', component: ProductDetails },

  { path: '**', component: NotFound }

];