import { Component } from '@angular/core';
import { AuthUser } from '../../../models/auth.models';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  standalone: false,
  styleUrl: './user-dashboard.component.scss',
  templateUrl: './user-dashboard.component.html',
})
export class UserDashboard {
  user:AuthUser | null = null;
  loading = true;

  constructor(private authService:AuthService, private router:Router){}

  ngOnInit(): void{
    this.loadUser();
  }

  loadUser(): void{
    this.authService.getUser().subscribe({
      next:(res)=>{
        this.loading = false;
        this.user = res.user;
      },
      error:()=>{
        this.loading = false;
        this.router.navigate(['/login']);
      }
    });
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
