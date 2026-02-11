import { Component, OnInit } from '@angular/core';
import { NewserviceService } from '../services/newservice.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-receiver2',
  templateUrl: './receiver2.component.html',
  styleUrls: ['./receiver2.component.css']
})
export class Receiver2Component implements OnInit {

  users: any[] = [];

constructor(private userService: UserService) {}

ngOnInit() {
  this.loadUsers();
}

loadUsers() {
  this.userService.getUsers()
    .subscribe(data => {
      this.users = data;
    });
}

// ⭐ Add user and update UI
addNewUser() {
  const newUser = { name: 'Tushar', email: 'tushar@test.com' };

  this.userService.addUser(newUser)
    .subscribe(res => {

      // ✅ append new user to UI list
      this.users.push(res);

      console.log('User added:', res);
    });
}

}
