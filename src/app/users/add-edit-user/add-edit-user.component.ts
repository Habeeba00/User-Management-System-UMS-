import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UsersService } from '../users.service';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-add-edit-user',
  templateUrl: './add-edit-user.component.html',
  styleUrls: ['./add-edit-user.component.scss'],
  providers: [DatePipe]
})
export class AddEditUserComponent implements OnInit {
  errorMessage: string = '';
  userId: string | null = null;
  isEditMode: boolean = false;

  constructor(
    private _UsersService:UsersService,
    private _ActivatedRoute:ActivatedRoute,
    private _DatePipe: DatePipe,
    private toastr: ToastrService
  ) {}

  userForm = new FormGroup({
    firstName: new FormControl(null,[
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50)
    ]),
    lastName: new FormControl(null, [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50)
    ]),
    email: new FormControl(null, [
      Validators.required,
      Validators.email
    ]),
    phone: new FormControl(null, [
      Validators.required,
      Validators.minLength(11),
      Validators.pattern(/^[0-9+\-\s()]+$/)
    ]),
    age: new FormControl(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(100)
    ]),
    birthDate: new FormControl(null,[
      Validators.required
    ]),
  });

ngOnInit(): void {
    this.userId = this._ActivatedRoute.snapshot.paramMap.get('id');

    if (this.userId) {
      this.isEditMode = true;
      this.loadUserData(this.userId);
    }
}

onSubmit(data:any) {
  if(this.userId){
    this.editUser(data);
  }
  else{
    this.addUser(data);
  }
  }

  editUser(form: FormGroup) {
      this._UsersService.OnUpdateUser(Number(this.userId), form.value).subscribe({
        next: (response) => {
          console.log(response);
          this.errorMessage = '';
        },
        error: (error) => {
          console.log(error.error.message);
          this.errorMessage = error.error.message;
        },
        complete:()=>{
          this.toastr.success('User updated successfully!', 'Success');
        }

      });
  }

  addUser(form: FormGroup) {
    this._UsersService.onAddUser(form.value).subscribe({
      next: (response) =>{
      console.log(response);
      this.errorMessage = '';
      this.userForm.reset();
    },
        error: (error) => {
          console.log(error.error.message);
          this.errorMessage=error.error.message;
        },
        complete:()=>{
          this.toastr.success('User added successfully!', 'Success');
        }
    });
  }

  loadUserData(userId: string) {
    this._UsersService.getUserById(+userId).subscribe({
      next: (response) => {
        console.log(response);
        this.userForm.patchValue({
          firstName: response.firstName,
          lastName: response.lastName,
          email: response.email,
          phone: response.phone,
          age: response.age,
          birthDate:this._DatePipe.transform(response.birthDate, 'yyyy-MM-dd')as any
        });
      },
      error: (error) => {
        console.error('Error loading user:', error);
        this.errorMessage = 'Failed to load user data';
      }
    });
  }




}
