import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { users } from '../models/data';

@Injectable({
  providedIn: 'root'
})
export class Users {

  getUser(email: string): User | undefined {
    return users.find(user => user.email.toLowerCase() === email.trim().toLowerCase());
  }

  register(
    email: string,
    password: string,
    fullName: string,
    birthDate: string,
    gender: string
  ): boolean {

    if (this.getUser(email)) {
      return false;
    }

    const newUser = new User(
      email.trim().toLowerCase(),
      password,
      fullName.trim(),
      birthDate,
      gender
    );

    users.push(newUser);
    return true;

  }

  login(email: string, password: string): boolean {

    const user = this.getUser(email);

    if (user && user.password === password) {

      const profile = {
        email: user.email,
        fullName: user.fullName,
        birthDate: user.birthDate,
        gender: user.gender,
        image: user.image
      };

      sessionStorage.setItem('currentUser', JSON.stringify(profile));
      return true;

    }

    return false;

  }

}
