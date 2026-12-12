import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
@Component({standalone:true,imports:[FormsModule,CommonModule],template:`
<div class="login-wrap"><div class="login-card"><div class="login-logo">E</div><h1>Bienvenido a EduControl</h1><p>Ingresa tus credenciales para continuar</p>
<form (ngSubmit)="submit()"><label>Correo electrónico</label><input type="email" name="email" [(ngModel)]="email" placeholder="nombre@institucion.edu" required>
<label>Contraseña</label><input type="password" name="password" [(ngModel)]="password" placeholder="••••••••" required>
<div class="error" *ngIf="error">{{error}}</div><button class="primary full" [disabled]="loading">{{loading?'Ingresando...':'Iniciar sesión'}}</button></form>
<div class="demo"><b>Accesos de demostración</b><small>admin@educontrol.test · docente@educontrol.test · alumno@educontrol.test</small><small>Contraseña: Demo123*</small></div>
</div></div>`})
export class LoginComponent {
 email='admin@educontrol.test';password='Demo123*';error='';loading=false;
 constructor(private auth:AuthService,private router:Router){}
 submit(){this.loading=true;this.error='';this.auth.login(this.email,this.password).subscribe({next:()=>this.router.navigate(['/dashboard']),error:e=>{this.error=e.error?.message||'No se pudo iniciar sesión';this.loading=false;},complete:()=>this.loading=false});}
}
