import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './core/guards';
export const routes:Routes=[
 {path:'login',loadComponent:()=>import('./pages/login.component').then(m=>m.LoginComponent)},
 {path:'',canActivate:[authGuard],children:[
  {path:'dashboard',loadComponent:()=>import('./pages/dashboard.component').then(m=>m.DashboardComponent)},
  {path:'admin/:resource',canActivate:[roleGuard(['ADMINISTRADOR'])],loadComponent:()=>import('./pages/resource.component').then(m=>m.ResourceComponent)},
  {path:'docente/:resource',canActivate:[roleGuard(['DOCENTE'])],loadComponent:()=>import('./pages/resource.component').then(m=>m.ResourceComponent)},
  {path:'alumno/:resource',canActivate:[roleGuard(['ALUMNO'])],loadComponent:()=>import('./pages/resource.component').then(m=>m.ResourceComponent)},
  {path:'',pathMatch:'full',redirectTo:'dashboard'}
 ]},
 {path:'**',redirectTo:'dashboard'}
];
