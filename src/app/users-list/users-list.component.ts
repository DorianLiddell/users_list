import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css']
})
export class UsersListComponent {
  users: User[] = [
    { id: 1, name: 'Иван Иванов', email: 'ivan@example.com', active: true },
    { id: 2, name: 'Петр Петров', email: 'petr@example.com', active: false },
    { id: 3, name: 'Светлана Смирнова', email: 'sveta@example.com', active: true },
    { id: 4, name: 'Анна Каренина', email: 'anna@example.com', active: false },
    { id: 5, name: 'Алексей Морозов', email: 'alexey@example.com', active: true },
    { id: 6, name: 'Мария Соколова', email: 'maria@example.com', active: false },
    { id: 7, name: 'Дмитрий Кузнецов', email: 'dmitry@example.com', active: true },
    { id: 8, name: 'Ольга Воробьева', email: 'olga@example.com', active: true },
    { id: 9, name: 'Сергей Николаев', email: 'sergey@example.com', active: false },
    { id: 10, name: 'Екатерина Фролова', email: 'ekaterina@example.com', active: true },
    { id: 11, name: 'Андрей Павлов', email: 'andrey@example.com', active: false },
    { id: 12, name: 'Виктория Белова', email: 'victoria@example.com', active: true },
    { id: 13, name: 'Максим Орлов', email: 'maxim@example.com', active: false },
    { id: 14, name: 'Наталья Зайцева', email: 'natalia@example.com', active: true },
    { id: 15, name: 'Игорь Сидоров', email: 'igor@example.com', active: false }
  ];

  searchTerm = '';
  filterStatus: 'all' | 'active' | 'inactive' = 'all';
  selectedEmail: string | null = null;
  showWarning: boolean = false; 

  get filteredUsers(): User[] {
    return this.users
      .filter(user =>
        user.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      )
      .filter(user => {
        if (this.filterStatus === 'active') return user.active;
        if (this.filterStatus === 'inactive') return !user.active;
        return true;
      });
  }

  selectUser(user: User) {
    this.selectedEmail = user.email;
  }

  onSearchInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    this.showWarning = /[0-9]/.test(value);
    this.searchTerm = value.replace(/[0-9]/g, '');
    input.value = this.searchTerm;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (
      !target.closest('li') &&
      !target.closest('.email-block')
    ) {
      this.selectedEmail = null;
    }
  }
}

