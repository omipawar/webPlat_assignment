import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginPageComponent } from './pages/login/login-page.component';
import { AuthGuard } from './guards/auth.guard';
import { ProfilePageComponent } from './pages/profile/profile-page.component';
import { UsersPageComponent } from './pages/users/users-page.component';
import { ProductsPageComponent } from './pages/products/products-page.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

const routes: Routes = [
  { path: 'login', component: LoginPageComponent },
  {
    path: 'profile',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', component: ProfilePageComponent },
      { path: 'users', component: UsersPageComponent },
      { path: 'products', component: ProductsPageComponent },
    ]
  },
  { path: '**', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
