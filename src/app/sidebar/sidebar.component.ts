import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  userName: string | null='';
  userImage: string | null='';
  userId: string | null='';
  constructor() {
    this.userName = localStorage.getItem('fullName');
    this.userImage = localStorage.getItem('userImage');
    this.userId = localStorage.getItem('userId');
  }
}
