import { Component } from '@angular/core';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css'
})
export class UserDetails {

  user: Omit<User, 'password'> | null =
    JSON.parse(sessionStorage.getItem('currentUser') || 'null');

}
