import { Component, OnInit } from '@angular/core';
import { AuthService } from '../shared/auth.service';
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  email: string = '';
  password: string = '';

  constructor(private auth : AuthService) {}

  ngOnInit(): void {

  } 

  login() {

    if(this.email === '' || this.password === '') {
      alert('Please fill in all fields');
      return;
    }

    this.auth.login(this.email, this.password);
    this.email = '';
    this.password = '';
  }

  signInWithGoogle() {
    this.auth.googleSignIn();
  }

}
