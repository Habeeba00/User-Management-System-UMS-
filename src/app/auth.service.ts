import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private _HttpClient:HttpClient){}

  onSignIn(data:any):Observable<any>{
    return this._HttpClient.post('auth/login',data);
  }


}
