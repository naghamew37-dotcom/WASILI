import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Users } from '../../services/users';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  private fb = inject(FormBuilder);
  private usersService = inject(Users);
  private router = inject(Router);

  message = '';
  today = new Date().toLocaleDateString('sv-SE');

  registerForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    fullName: ['', [Validators.required, Validators.pattern(/\S/)]],
    birthDate: ['', Validators.required],
    gender: ['', Validators.required]
  });

  onSubmit() {

    if (this.registerForm.invalid) {
      return;
    }

    const { email, password, fullName, birthDate, gender } =
      this.registerForm.getRawValue();

    if (birthDate > this.today) {
      this.message = 'Invalid birth date';
      return;
    }

    if (this.usersService.register(email, password, fullName, birthDate, gender)) {
      this.router.navigateByUrl('/profile/login');
    } else {
      this.message = 'User already exists';
    }

  }

}
