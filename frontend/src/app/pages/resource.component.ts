import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgFor, NgIf, JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/api.service';
@Component({standalone:true,imports:[NgFor,NgIf,JsonPipe,FormsModule],template:`
<section class="page"><span class="eyebrow">GESTIÓN DE INFORMACIÓN</span><h1>{{title}}</h1><p class="muted">Consulta y administra los registros disponibles según tu perfil.</p>
<div class="toolbar" *ngIf="canEdit"><button class="primary" (click)="newRecord()">＋ Nuevo registro</button><button class="secondary" (click)="load()">Actualizar</button></div>
<div class="error" *ngIf="error">{{error}}</div><div class="success" *ngIf="message">{{message}}</div>
<div class="table-card"><div class="table-head"><b>Registros</b><span>{{rows.length}} resultados</span></div>
<div class="table-scroll"><table *ngIf="rows.length"><thead><tr><th *ngFor="let key of keys(rows[0])">{{key}}</th><th *ngIf="canEdit">Acciones</th></tr></thead>
<tbody><tr *ngFor="let row of rows"><td *ngFor="let key of keys(row)">{{row[key]}}</td><td *ngIf="canEdit"><button class="link-btn" (click)="edit(row)">Editar</button><button class="link-btn danger-text" (click)="remove(row)">Eliminar</button></td></tr></tbody></table><div class="empty" *ngIf="!rows.length">No hay registros para mostrar.</div></div></div>
<div class="modal-back" *ngIf="showForm"><div class="form-card"><h2>{{editing?'Editar':'Crear'}} registro</h2><p class="muted">Introduce los campos como objeto JSON.</p><textarea [(ngModel)]="jsonText" rows="12" spellcheck="false"></textarea><div class="form-actions"><button class="secondary" (click)="showForm=false">Cancelar</button><button class="primary" (click)="save()">Guardar</button></div></div></div>
</section>`})
export class ResourceComponent implements OnInit {
 resource='';title='';rows:any[]=[];error='';message='';showForm=false;editing=false;editId=0;jsonText='{}';canEdit=true;
 private names:Record<string,string>={usuarios:'Usuarios',docentes:'Docentes',alumnos:'Alumnos',secciones:'Secciones',cursos:'Cursos',matriculas:'Matrículas',notas:'Notas'};
 constructor(private route:ActivatedRoute,private api:ApiService){}
 ngOnInit(){this.route.paramMap.subscribe(p=>{this.resource=p.get('resource')||'cursos';this.title=this.names[this.resource]||this.resource;this.canEdit=this.resource!=='cursos' || location.pathname.startsWith('/admin/');this.canEdit=this.canEdit && (!location.pathname.startsWith('/docente/') || this.resource==='notas') && !location.pathname.startsWith('/alumno/');this.load();});}
 load(){this.error='';this.api.list(this.resource).subscribe({next:r=>this.rows=r,error:e=>this.error=e.error?.message||'No se pudieron cargar los datos'});}
 keys(row:any){return Object.keys(row||{}).filter(k=>k!=='password_hash');}
 newRecord(){this.editing=false;this.editId=0;this.jsonText='{}';this.showForm=true;}
 edit(row:any){this.editing=true;this.editId=row.id_usuario||row.id_docente||row.id_alumno||row.id_seccion||row.id_curso||row.id_matricula||row.id_nota;const copy={...row};delete copy.password_hash;this.jsonText=JSON.stringify(copy,null,2);this.showForm=true;}
 save(){try{const data=JSON.parse(this.jsonText);const req=this.editing?this.api.update(this.resource,this.editId,data):this.api.create(this.resource,data);req.subscribe({next:()=>{this.showForm=false;this.message='Registro guardado correctamente';this.load();},error:e=>this.error=e.error?.message||'Error al guardar'});}catch{this.error='El contenido debe ser un JSON válido';}}
 remove(row:any){const id=row.id_usuario||row.id_docente||row.id_alumno||row.id_seccion||row.id_curso||row.id_matricula||row.id_nota;if(confirm('¿Deseas eliminar este registro?'))this.api.delete(this.resource,id).subscribe({next:()=>this.load(),error:e=>this.error=e.error?.message||'No se pudo eliminar'});}
}
