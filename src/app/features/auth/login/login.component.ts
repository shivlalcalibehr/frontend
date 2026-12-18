import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { LoginRequest } from '../../../models/auth.models';

@Component({
  selector: 'app-login',
  standalone: false,
  styleUrl: './login.component.scss',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  loginForm!: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(private fb:FormBuilder, private router:Router, private authService:AuthService){}

  ngOnInit(): void{
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  login(): void {
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = ''

    const loginData: LoginRequest = this.loginForm.value;

    this.authService.login(loginData).subscribe({
      next:()=>{
        this.authService.getUser().subscribe({
          next:(res)=>{
            const role = res.user.role;
            this.loading = false;
            if(role === 'user'){
              this.router.navigate(['/dashboard']);
            } else if(role === 'admin' || role === 'manager' || role === 'viewer'){
              this.router.navigate(['/admin/dashboard']);
            } else{
              this.errorMessage = "Invalid user role";
              this.authService.logout().subscribe();
            }
          },
          error: (err)=>{
            this.loading = false;
            this.errorMessage = err.error?.message || "Unable to retrieve user detail";
          }
        });
      },
      error:(err)=>{
        this.loading = false;
        this.errorMessage = err.error?.message || 'Login failed, please try again';
      }
    });
  }
}
