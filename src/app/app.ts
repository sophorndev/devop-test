import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  isLogin = true;

  username = '';
  password = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  toggleForm() {
    this.isLogin = !this.isLogin;
  }

  login() {
    this.http.get<any>('user.json').subscribe((user) => {
      if (
        this.username === user.username &&
        this.password === user.password
      ) {
        alert('Login Success');
        this.router.navigate(['/home']);
      } else {
        alert('Invalid Username or Password');
      }
    });
  }
}