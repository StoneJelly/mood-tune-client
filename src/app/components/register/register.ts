import { Component, OnInit } from '@angular/core';
import { AuthService } from '../shared/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {

  email: string = '';
  password: string = '';

  constructor(private auth: AuthService) {}

  ngOnInit(): void {

  }

   register() {

    if(this.email === '' || this.password === '') {
      alert('Please fill in all fields');
      return;
    }

    this.auth.register(this.email, this.password);
    this.email = '';
    this.password = '';
  }
}
