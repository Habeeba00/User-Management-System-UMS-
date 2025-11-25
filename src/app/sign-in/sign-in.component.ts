import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss']
})
export class SignInComponent {
  errorMessage:string='';
  sucussMessage:string='';

  SinginForm=new FormGroup({
    username:new FormControl(null,[
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(20)]),

    password:new FormControl(null,[
      Validators.required,
      // Validators.pattern('[a-z]')
      ]
    ),
  });
  constructor(private _AuthService:AuthService,private _Router:Router) { }

  signIn(data:FormGroup)
  {
    console.log(data.value);

    this._AuthService.onSignIn(data.value).subscribe({
      next:(response)=>{
        console.log(response);
        localStorage.setItem('userToken',response.accessToken);
        localStorage.setItem('userId', response.id.toString());
        localStorage.setItem('fullName',`${response.firstName} ${response.lastName}`);
        localStorage.setItem('userImage',response.image);
      },
        error: (error)=>{
          console.log(error.error.message);
          this.errorMessage=error.error.message;
        },
        complete:()=>{
          this.errorMessage='';
          this.sucussMessage='Login successful!';
          console.log('Login request completed.');
          this._Router.navigate(['/home']);
        }
    });
  }


}
