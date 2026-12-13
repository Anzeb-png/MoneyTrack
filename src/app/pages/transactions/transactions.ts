import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FilterBar } from '../../components/filter-bar/filter-bar';

@Component({
  selector: 'app-transactions',
  imports: [
    RouterLink,
    RouterLinkActive,
    FilterBar
  ],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css'
})
export class Transactions {
  selectedFilter = 'all';

  onFilterChange(filter: string): void {
    this.selectedFilter = filter;
  }
}