import { Component, signal } from '@angular/core';
import { AuthUser } from '../../../models/auth.models';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: false,
  styleUrl: './admin-dashboard.component.scss',
  templateUrl: './admin-dashboard.component.html',
})
export class AdminDashboard {
   user = signal<AuthUser | null>(null);
    loading = signal<boolean>(true);
  
    constructor(private authService:AuthService, private router:Router){}
  
    ngOnInit(): void{
      this.loadUser();
    }
  
    loadUser(): void{
      this.authService.getUser().subscribe({
        next:(res)=>{
          this.loading.set(false)
          this.user.set(res.user);
        },
        error:()=>{
          this.loading.set(false);
          this.router.navigate(['/login']);
        }
      });
    }
  
    hasRole(roles: AuthUser['role'][]): boolean{
      const currentUser = this.user();
      return !!currentUser && roles.includes(currentUser.role);
    }
  
    logout(): void{
      this.authService.logout().subscribe({
        next:()=>{
          this.router.navigate(['/login']);
        },
        error:()=>{
          this.router.navigate(['/login']);
        }
      })
    }
}
