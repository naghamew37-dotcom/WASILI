
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  siteName = 'WASILI';
  student1Name = 'Student One';
  student1Email = 'student1@example.com';

  student2Name = 'Student Two';
  student2Email = 'student2@example.com';

}