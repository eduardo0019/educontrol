import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from './core/auth.service';
@Component({selector:'app-root',standalone:true,imports:[RouterOutlet,RouterLink,RouterLinkActive,NgIf],template:`
<div class="shell">
 <aside class="sidebar" *ngIf="auth.isLogged()">
  <div class="brand"><span class="brand-icon">E</span><div><b>EduControl</b><small>Gestión académica</small></div></div>
  <nav><a routerLink="/dashboard" routerLinkActive="active">▦ &nbsp; Dashboard</a>
   <ng-container *ngIf="auth.hasRole(['ADMINISTRADOR'])">
    <p class="nav-label">ADMINISTRACIÓN</p>
    <a routerLink="/admin/usuarios">Usuarios</a><a routerLink="/admin/docentes">Docentes</a><a routerLink="/admin/alumnos">Alumnos</a><a routerLink="/admin/secciones">Secciones</a><a routerLink="/admin/cursos">Cursos</a><a routerLink="/admin/matriculas">Matrículas</a><a routerLink="/admin/notas">Notas</a>
   </ng-container>
   <ng-container *ngIf="auth.hasRole(['DOCENTE'])"><p class="nav-label">DOCENCIA</p><a routerLink="/docente/cursos">Mis cursos</a><a routerLink="/docente/alumnos">Alumnos</a><a routerLink="/docente/notas">Gestionar notas</a></ng-container>
   <ng-container *ngIf="auth.hasRole(['ALUMNO'])"><p class="nav-label">MI ESPACIO</p><a routerLink="/alumno/cursos">Mis cursos</a><a routerLink="/alumno/notas">Mis notas</a></ng-container>
  </nav>
  <button class="logout" (click)="auth.logout()">↪ Cerrar sesión</button>
 </aside>
 <main class="main"><header *ngIf="auth.isLogged()"><span>Plataforma de gestión académica</span><div class="profile"><span class="avatar">{{auth.user()?.nombre?.charAt(0)}}</span><span>{{auth.user()?.nombre}} {{auth.user()?.apellido}}<small>{{auth.user()?.rol}}</small></span><button (click)="auth.logout()">Salir</button></div></header><router-outlet/></main>
</div>`})
export class AppComponent {constructor(public auth:AuthService){}}
