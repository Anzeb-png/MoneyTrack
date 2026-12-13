import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-transaction-item',
  imports: [DecimalPipe],
  templateUrl: './transaction-item.html',
  styleUrl: './transaction-item.css'
})
export class TransactionItem {
  @Input() title = '';
  @Input() category = '';
  @Input() amount = 0;
  @Input() type: 'income' | 'expense' = 'expense';
  @Input() date = '';
}