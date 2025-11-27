import { Component, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { AuthService } from './components/shared/auth.service';
import { filter } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  protected readonly title = signal('mood-tune-client');

  public showNavbar: boolean = false;
  private hiddenRoutes: string[] = [
    '/login', 
    '/register', 
    '/forgot-password', 
    '/verify-email', 
    '/' // For the initial empty path that redirects to login
  ];

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        // The navbar should be visible if the current URL is NOT in the hiddenRoutes array.
        this.showNavbar = !this.hiddenRoutes.includes(event.urlAfterRedirects);
        
        // Console logging to help you verify the logic (optional)
        // console.log('Current URL:', event.urlAfterRedirects);
        // console.log('Show Navbar:', this.showNavbar);
      });
  }

  register() {
    this.auth.logout();
  }
}
