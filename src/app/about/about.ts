import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.css'
})

export class About {

  @Output() accessibilityChange = new EventEmitter<boolean>();

  accessible = false;

  foodImage = '/wasiliFood.png';

  student1Name = 'Nagham';
  student1Id = '123456789';
  student1Image = '/student11.jpeg';

  student2Name = 'Shada';
  student2Id = '987654321';
  student2Image = '/student22.jpeg';

  changeAccessibility() {
    this.accessible = !this.accessible;
    this.accessibilityChange.emit(this.accessible);
  }

}