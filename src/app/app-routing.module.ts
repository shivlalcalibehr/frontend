import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { UserDashboard } from './features/dashboard/user-dashboard/user-dashboard.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { AdminDashboard } from './features/dashboard/admin-dashboard/admin-dashboard.component';
import { AdminProductsComponent } from './features/products/admin-products/admin-products.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path:'dashboard',
    component: UserDashboard,
    canActivate: [authGuard, roleGuard],
    data:{
      roles: ['user']
    }
  },
  {
    path:'admin/dashboard',
    component: AdminDashboard,
    canActivate: [authGuard, roleGuard],
    data:{
      roles: ['admin', 'manager', 'viewer']
    }
  },
  {
    path: 'admin/products',
    component: AdminProductsComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] }
  },
  {
    path: '**',
    component: LoginComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
