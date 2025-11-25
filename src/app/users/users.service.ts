import { User } from './user';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { map, Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private _HttpClient:HttpClient) { }

  getAllUsers():Observable<any>{
    return this._HttpClient.get('users?limit=10');
  }

  onAddUser(form:FormGroup):Observable<any>{
    return this._HttpClient.post('users/add',form)
  }

  getUserById(id:number):Observable<any>{
    return this._HttpClient.get(`users/${id}`);
  }

  OnUpdateUser(id:number,form:FormGroup):Observable<any>{
    return this._HttpClient.put(`users/${id}`,form)
  }
  OnDeleteUser(id:number):Observable<any>{
    return this._HttpClient.delete(`users/${id}`)
  }
}
