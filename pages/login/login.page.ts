import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone:false,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {

  email = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  login() {
    const ok = this.auth.login(this.email, this.password);

    if (ok) {
      this.router.navigateByUrl('/deals');
    } else {
      alert(' Usuario o contraseña incorrectos');
    }
  }
}