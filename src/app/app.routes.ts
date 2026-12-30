import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './product-details/product-details';
import { Catalog } from './catalog/catalog';
import { Profile } from './profile/profile';
import { Login } from './profile/login/login';
import { Register } from './profile/register/register';
import { UserDetails } from './profile/user-details/user-details';

export const routes: Routes = [

  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: Home },

  { path: 'about', component: About },

  { path: 'product/:id', component: ProductDetails },

  { path: 'catalog', component: Catalog },

  {
    path: 'profile',
    component: Profile,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login },
      { path: 'register', component: Register },
      { path: 'userDetails', component: UserDetails }
    ]
  },
  { path: '**', component: NotFound }

];