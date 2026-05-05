import { Injectable } from '@angular/core';

interface User {
  name: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private usersKey = 'users';
  private sessionKey = 'session';

  constructor() {}


  register(user: User): boolean {

    if (!user.email || !user.password || !user.name) {
      return false;
    }

    const users: User[] = this.getUsers();

    const exists = users.find(u => u.email === user.email);
    if (exists) return false;

    users.push(user);
    localStorage.setItem(this.usersKey, JSON.stringify(users));

    return true;
  }


  login(email: string, password: string): boolean {

    if (!email || !password) return false;

    const users: User[] = this.getUsers();

    const user = users.find(u =>
      u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem(this.sessionKey, JSON.stringify(user));
      return true;
    }

    return false;
  }

  

  logout() {
    localStorage.removeItem(this.sessionKey);
  }


  getSession(): User | null {
    try {
      return JSON.parse(localStorage.getItem(this.sessionKey) || 'null');
    } catch {
      return null;
    }
  }

  isLogged(): boolean {
    return this.getSession() !== null;
  }

 
  private getUsers(): User[] {
    try {
      return JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    } catch {
      return [];
    }
  }
}