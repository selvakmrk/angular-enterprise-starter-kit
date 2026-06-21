import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private users: User[] = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Active' },
    { id: 3, name: 'Carol Lee', email: 'carol@example.com', role: 'Manager', status: 'Inactive' },
    { id: 4, name: 'David Kim', email: 'david@example.com', role: 'User', status: 'Active' },
    { id: 5, name: 'Eve Torres', email: 'eve@example.com', role: 'User', status: 'Active' }
  ];

  constructor() {}

  getUsers(): Observable<User[]> {
    return of(this.users.slice());
  }

  getUserById(id: number): Observable<User | undefined> {
    return of(this.users.find(u => u.id === id));
  }
}
