import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { About } from './about/about';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  accessible = false;

  onAccessibilityChange(value: boolean) {
    this.accessible = value;
  }

  onActivate(component: any) {
    if (component instanceof About) {
      component.accessible = this.accessible;

      component.accessibilityChange.subscribe((value: boolean) => {
        this.onAccessibilityChange(value);
      });
    }
  }

}