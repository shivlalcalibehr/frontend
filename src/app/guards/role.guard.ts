import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../services/token.service';
import { AuthUser } from '../models/auth.models';
import { AuthService } from '../services/auth.service';
import { catchError, map, of } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

export const roleGuard: CanActivateFn = (route:ActivatedRouteSnapshot) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const tokenService= inject(TokenService);
  const token = tokenService.getToken();

  if(!token){
    return router.createUrlTree(['/login']);
  }

  const allowedRoles = route.data['roles'] as AuthUser['role'][];

  return authService.getUser().pipe(
    map((res)=>{
      const userRole = res.user.role;
      return allowedRoles.includes(userRole) ? true : router.createUrlTree(['/unauthorized']);
    }),

    catchError((error:HttpErrorResponse)=>{
      if(error.status === 401){
        tokenService.removeToken();
        return of(router.createUrlTree(['login']));
      }

      return of(router.createUrlTree(['/error']));
    })
  )
};
