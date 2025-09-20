import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  pageTitle: string = 'Dashboard';
  constructor(private auth: AuthService, private router: Router) {

  }

  logout() { this.auth.logout(); }

  ngOnInit(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updatePageTitle(event.urlAfterRedirects);
      });
  }

  updatePageTitle(url: string) {
    if (url.includes('users')) {
      this.pageTitle = 'User Page';
    } else if (url.includes('products')) {
      this.pageTitle = 'Product Page';
    } else {
      this.pageTitle = 'Dashboard';
    }
  }
}
