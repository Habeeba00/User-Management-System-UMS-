import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing.module';
import { UsersComponent } from './users.component';
import { ProfileComponent } from './profile/profile.component';
import { AddEditUserComponent } from './add-edit-user/add-edit-user.component';
import { ReactiveFormsModule, ɵInternalFormsSharedModule } from "@angular/forms";


@NgModule({
  declarations: [
    UsersComponent,
    ProfileComponent,
    AddEditUserComponent
  ],
  imports: [
    CommonModule,
    UsersRoutingModule,
    ɵInternalFormsSharedModule,
    ReactiveFormsModule

]
})
export class UsersModule { }
