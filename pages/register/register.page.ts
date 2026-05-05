import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  standalone: false,
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage {

  name = '';
  email = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  register() {

    if (!this.name || !this.email || !this.password) {
      alert('Completa todos los campos');
      return;
    }

    const ok = this.auth.register({
      name: this.name,
      email: this.email,
      password: this.password
    });

    if (ok) {
      alert('Cuenta creada correctamente ');
      this.router.navigateByUrl('/login');
    } else {
      alert(' El usuario ya existe');
    }
  }
}