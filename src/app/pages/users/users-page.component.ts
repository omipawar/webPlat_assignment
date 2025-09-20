import { Component, OnDestroy, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { debounceTime, distinctUntilChanged, Subject, Subscription } from 'rxjs';

@Component({
  selector: 'app-users-page',
  templateUrl: './users-page.component.html',
  styleUrls: ['./users-page.component.css']
})
export class UsersPageComponent implements OnInit, OnDestroy {
  users: any[] = [];
  copy: any[] = [];
  searchTerm = '';
  private searchTextChanged = new Subject<string>();
  private subscription!: Subscription;
  constructor(private userService: UserService) { }
  ngOnInit() {
    this.userService.getUsers().subscribe(u => {
      this.users = u.users;
      this.copy = u.users;
    });

    this.subscription = this.searchTextChanged.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(value => {
      this.filteredUsers();
    });
  }

  filteredUsers() {
    const term = this.searchTerm.toLowerCase();

    this.users = this.copy.filter(u =>
      (u.firstName?.toLowerCase().includes(term)) ||
      (u.lastName?.toLowerCase().includes(term))
    );
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  onSearchTextChange(value: string): void {
    this.searchTextChanged.next(value);
  }
}