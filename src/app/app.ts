
import { Component } from '@angular/core';

import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { About } from './about/about';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Footer, About],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  accessible = false;

}