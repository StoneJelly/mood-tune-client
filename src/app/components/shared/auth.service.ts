import { Injectable } from '@angular/core';
import { Auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail, sendEmailVerification, GoogleAuthProvider, signInWithPopup } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { errorContext } from 'rxjs/internal/util/errorContext';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(private auth: Auth, private router: Router) {}

  //LOGIN
  login(email: string, password: string) {
    signInWithEmailAndPassword(this.auth, email, password)
      .then((res) => {
        localStorage.setItem('token', 'true');

        if (res.user?.emailVerified == true) {
          this.router.navigate(['/dashboard']);
        } else {
          this.router.navigate(['/verify-email']);
        }
      })
      .catch((err: Error) => {
        alert(err.message);
      });
  }

  //REGISTER
  register(email: string, password: string) {
    createUserWithEmailAndPassword(this.auth, email, password)
      .then((res) => {
        alert('Registration successful');
        this.router.navigate(['/login']);
        this.sendEmailForVerification(res.user);
      })
      .catch((err: Error) => {
        alert(err.message);
      });
  }

  //LOGOUT
  logout() {
    signOut(this.auth)
      .then(() => {
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      })
      .catch((err: Error) => {
        alert(err.message);
      });
  }

  //forgot password
  forgotPassword(email: string) {
    sendPasswordResetEmail(this.auth, email)
      .then(() => {
        alert('Password reset email sent');
        this.router.navigate(['/verify-email']);
      })
      .catch((err: Error) => {
        alert(err.message);
      });
  }

  //Email verification
  sendEmailForVerification(user: any) {
    sendEmailVerification(user)
      .then(() => {
        this.router.navigate(['/verify-email']);
      })
      .catch((err: Error) => {
        alert('Error while sending email verification');
      });
  }

  //Sign in with Google
   googleSignIn() {
    return signInWithPopup(this.auth, new GoogleAuthProvider()). then((res) => {

      this.router.navigate(['/dashboard']);
      localStorage.setItem('token', JSON.stringify(res.user?.uid));
   })
   .catch((err: Error) => {
        alert('Error while sending email verification');
      });
  }
}
