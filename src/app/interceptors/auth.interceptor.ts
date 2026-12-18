import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { TokenService } from "../services/token.service";
import { Observable } from "rxjs";
import { Injectable } from "@angular/core";


@Injectable()

export class AuthInterceptor implements HttpInterceptor{
    constructor(private tokenService:TokenService){}

    intercept(request:HttpRequest<unknown>, next:HttpHandler): Observable<HttpEvent<unknown>>{
        const token = this.tokenService.getToken();

        if(token){
            const authRequest = request.clone({
                setHeaders:{
                    Authorization: `Bearer ${token}`
                }
            });
            return next.handle(authRequest)
        }

        return next.handle(request);
    }
}