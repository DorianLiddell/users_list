import { Component } from '@angular/core';
import { UsersListComponent } from './users-list/users-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UsersListComponent],
  template: `
    <h1 style="text-align:center">Список пользователей</h1>
    <app-users-list></app-users-list>
  `
})
export class AppComponent { }


