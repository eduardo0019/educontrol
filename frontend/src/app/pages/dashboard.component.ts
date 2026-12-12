import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../core/auth.service';
import { RouterLink } from '@angular/router';
@Component({standalone:true,imports:[RouterLink,CommonModule],template:`
<section class="page"><div class="welcome"><div><span class="eyebrow">PANEL PRINCIPAL</span><h1>¡Hola, {{auth.user()?.nombre}}!</h1><p>Bienvenido al sistema de gestión académica EduControl.</p></div><div class="welcome-mark">E</div></div>
<h2>Accesos rápidos</h2><div class="tiles">
<a class="tile" routerLink="/admin/usuarios" *ngIf="auth.hasRole(['ADMINISTRADOR'])"><span>♙</span><b>Usuarios</b><small>Administrar accesos</small></a>
<a class="tile" routerLink="/admin/cursos" *ngIf="auth.hasRole(['ADMINISTRADOR'])"><span>▤</span><b>Cursos</b><small>Gestionar cursos</small></a>
<a class="tile" routerLink="/admin/secciones" *ngIf="auth.hasRole(['ADMINISTRADOR'])"><span>▦</span><b>Secciones</b><small>Periodos y capacidad</small></a>
<a class="tile" routerLink="/docente/notas" *ngIf="auth.hasRole(['DOCENTE'])"><span>✎</span><b>Gestionar notas</b><small>Registrar evaluaciones</small></a>
<a class="tile" routerLink="/docente/cursos" *ngIf="auth.hasRole(['DOCENTE'])"><span>▤</span><b>Mis cursos</b><small>Cursos asignados</small></a>
<a class="tile" routerLink="/alumno/notas" *ngIf="auth.hasRole(['ALUMNO'])"><span>★</span><b>Mis notas</b><small>Consultar calificaciones</small></a>
<a class="tile" routerLink="/alumno/cursos" *ngIf="auth.hasRole(['ALUMNO'])"><span>▤</span><b>Mis cursos</b><small>Consultar cursos</small></a>
</div><div class="info-panel"><b>Gestión académica centralizada</b><p>Administra usuarios, docentes, alumnos, secciones, cursos, matrículas y evaluaciones desde una sola plataforma.</p></div></section>`})
export class DashboardComponent {constructor(public auth:AuthService){}}
