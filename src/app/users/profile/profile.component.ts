import { UsersService } from './../users.service';
import { Component, OnInit } from '@angular/core';
import { User } from '../user';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent  implements  OnInit{
  // userProfile:User[]=[];
  userId:number=0;
  userDetails :User|any={};

  constructor(
    private _UsersService:UsersService,
    private _ActivatedRoute:ActivatedRoute){
    this.userId=_ActivatedRoute.snapshot.params['id']

  }
    ngOnInit(): void {
    this.getUserDetails();
  }


      getUserDetails(){
      this._UsersService.getUserById(this.userId).subscribe({
        next:(res)=>{
        console.log(res);
        this.userDetails=res;
        }
      })
    }
}




