import { Component, OnInit } from '@angular/core';
import { UsersService } from './users.service';
import { User } from './user';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit{
  ListUsers:User[]=[];
  constructor(
    private _UsersService:UsersService,
    private toastr: ToastrService
  ){}

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers(){
    this._UsersService.getAllUsers().subscribe({
      next:(response)=>{
        this.ListUsers=response.users;
        console.log(response.users);
      },
    })
  }

  deleteUser(id:number){
    this._UsersService.OnDeleteUser(id).subscribe({
      next:(response)=>{
        console.log(response);
        // this.getUsers();
      },
      error:(error)=>{
        this.toastr.error('Failed to delete user');
      },complete:()=>{
        this.toastr.success('User deleted successfully',);
      }
    })
  }

}
