import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  login(): void {
    this.http.post('http://localhost:5000/api/users/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        alert('Login successful!');
        // Optionally store token: localStorage.setItem('token', res.token);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        alert('Login failed: ' + (err.error?.msg || 'Unknown error'));
      }
    });
  }

}
