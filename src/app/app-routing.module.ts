import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignInComponent } from './sign-in/sign-in.component';
import { HomeComponent } from './home/home.component';
import { authGuard } from './auth.guard';

const routes: Routes = [
  {path: '', redirectTo: 'sign-in', pathMatch: 'full'},
  {path:'sign-in', component: SignInComponent, title: 'Sign In'},
  {path:'home', component: HomeComponent, title: 'Home',canActivate:[authGuard],
    children:[
    {path: '', redirectTo: 'users', pathMatch: 'full'},
    { path: 'users', loadChildren: () => import('./users/users.module').then(m => m.UsersModule) }
  ]},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
