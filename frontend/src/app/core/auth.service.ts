import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { Router } from '@angular/router';
export interface User { id:number; rol:string; nombre:string; apellido:string; email:string; }
@Injectable({providedIn:'root'})
export class AuthService {
  private api='http://localhost:3000/api';
  user=signal<User|null>(this.readUser());
  constructor(private http:HttpClient,private router:Router){}
  private readUser():User|null { try{return JSON.parse(localStorage.getItem('edu_user')||'null');}catch{return null;} }
  login(email:string,password:string){return this.http.post<{token:string,user:User}>(`${this.api}/auth/login`,{email,password}).pipe(tap(r=>{localStorage.setItem('edu_token',r.token);localStorage.setItem('edu_user',JSON.stringify(r.user));this.user.set(r.user);}));}
  logout(){localStorage.removeItem('edu_token');localStorage.removeItem('edu_user');this.user.set(null);this.router.navigate(['/login']);}
  token(){return localStorage.getItem('edu_token');}
  isLogged(){return !!this.token() && !!this.user();}
  hasRole(roles:string[]){return !!this.user() && roles.includes(this.user()!.rol);}
}
