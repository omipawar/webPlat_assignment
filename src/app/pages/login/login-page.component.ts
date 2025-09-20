
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { fadeIn, shake } from '../../animations';
import { ToastService } from 'src/app/services/toast.service';

@Component({
  selector: 'app-login',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css'],
  animations: [fadeIn, shake]
})
export class LoginPageComponent implements OnInit {
  form!: FormGroup;
  submitting = false;
  invalidState = false;
  readonly demoUser = { username: 'emilys', password: 'emilyspass' };

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router, private toastService: ToastService) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      username: [this.demoUser.username, [Validators.required]],
      password: [this.demoUser.password, [Validators.required]]
    });
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); this.triggerInvalid(); return; }
    this.submitting = true;
    const { username, password } = this.form.value;
    this.auth.login({ username, password }).subscribe({
      next: (res) => {
        localStorage.setItem('auth_token', res?.accessToken)
        this.router.navigate(['profile']);
        // this.toast.show('Logged in successfully', 'success');
        this.toastService.show('Login Successful!', 'success');
      },
      error: (err) => {
        console.error(err);
        // this.toast.show('Login failed. Check credentials', 'error');
        this.toastService.show('Invalid credentials!', 'error');
        this.triggerInvalid(); this.submitting = false;
      },
      complete: () => this.submitting = false
    });
  }

  triggerInvalid() {
    this.invalidState = true;
    setTimeout(() => this.invalidState = false, 700);
  }
}
