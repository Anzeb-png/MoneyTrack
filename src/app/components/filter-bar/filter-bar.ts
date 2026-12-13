import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-filter-bar',
  imports: [],
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.css'
})
export class FilterBar {
  @Output() filterChange = new EventEmitter<string>();

  selectedFilter = 'all';

  changeFilter(value: string): void {
    this.selectedFilter = value;
    this.filterChange.emit(value);
  }
}