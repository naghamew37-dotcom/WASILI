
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

  student1Name = 'Shada';
  student1Id = '123456789';
  student1Email = 'student1@example.com';
  student1Image = 'public/student1.jpg';

  student2Name = 'Nagham';
  student2Id = '987654321';
  student2Email = 'student2@example.com';
  student2Image = 'public/student2.jpg';

  changeAccessibility() {
    this.accessible = !this.accessible;
    this.accessibilityChange.emit(this.accessible);
  }

}