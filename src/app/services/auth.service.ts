import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'https://dummyjson.com/auth';
  constructor(private http: HttpClient, private router: Router) {}
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.api}/login`, credentials);
  }
  getProfile(): Observable<any> { return this.http.get(`${this.api}/me`); }
  logout(){ localStorage.removeItem('auth_token'); this.router.navigate(['/login']); }
}