import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {
  email = '';
  password = '';
  confirmPassword = '';

  constructor(private http: HttpClient, private router: Router) {}

  signup(): void {
    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    this.http.post('http://localhost:5000/api/users/signup', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: () => {
        alert('Signup successful!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(err.error?.msg || 'Signup failed');
      }
    });
  }
}
