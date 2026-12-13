import { Component, Input } from '@angular/core';
import { TransactionItem } from '../transaction-item/transaction-item';

export interface Transaction {
  id: number;
  title: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
}

@Component({
  selector: 'app-transaction-list',
  imports: [TransactionItem],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css'
})
export class TransactionList {
  @Input() transactions: Transaction[] = [];
}