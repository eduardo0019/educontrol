import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({providedIn:'root'})
export class ApiService {
 private base='http://localhost:3000/api';
 constructor(private http:HttpClient){}
 list(resource:string){return this.http.get<any[]>(`${this.base}/${resource}`);}
 create(resource:string,data:any){return this.http.post(`${this.base}/${resource}`,data);}
 update(resource:string,id:number,data:any){return this.http.put(`${this.base}/${resource}/${id}`,data);}
 delete(resource:string,id:number){return this.http.delete(`${this.base}/${resource}/${id}`);}
}
