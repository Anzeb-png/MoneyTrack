
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { SummaryCard } from '../../components/summary-card/summary-card';

import {
  TransactionList,
  Transaction
} from '../../components/transaction-list/transaction-list';

import { Header } from '../../components/header/header';
import { Sidebar } from '../../components/sidebar/sidebar';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-dashboard',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FontAwesomeModule,
    SummaryCard,
    TransactionList,
    Header,
    Sidebar,
    Footer
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  transactions = signal<Transaction[]>([
    {
      id: 1,
      title: 'Salary',
      category: 'Income',
      amount: 2000,
      type: 'income',
      date: 'Today'
    },
    {
      id: 2,
      title: 'Groceries',
      category: 'Food',
      amount: 85,
      type: 'expense',
      date: 'Yesterday'
    },
    {
      id: 3,
      title: 'Entertainment',
      category: 'Leisure',
      amount: 45,
      type: 'expense',
      date: 'Yesterday'
    }
  ]);

  showTransactionForm = signal(false);

  transactionType = signal<'income' | 'expense'>('expense');
  transactionTitle = signal('');
  transactionCategory = signal('Other');
  transactionAmount = signal<number | null>(null);

  get totalIncome(): number {
    return this.transactions()
      .filter(transaction => transaction.type === 'income')
      .reduce((sum, transaction) => sum + transaction.amount, 0);
  }

  get totalExpenses(): number {
    return this.transactions()
      .filter(transaction => transaction.type === 'expense')
      .reduce((sum, transaction) => sum + transaction.amount, 0);
  }

  get totalBalance(): number {
    return this.totalIncome - this.totalExpenses;
  }

  openTransactionForm(): void {
    this.showTransactionForm.set(true);
  }

  closeTransactionForm(): void {
    this.showTransactionForm.set(false);
  }

  addTransaction(): void {
    const title = this.transactionTitle().trim();
    const amount = this.transactionAmount();

    if (
      !title ||
      amount === null ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now(),
      title,
      category: this.transactionCategory(),
      amount,
      type: this.transactionType(),
      date: new Date().toLocaleDateString()
    };

    this.transactions.update(currentTransactions => [
      newTransaction,
      ...currentTransactions
    ]);

    this.transactionTitle.set('');
    this.transactionCategory.set('Other');
    this.transactionAmount.set(null);
    this.transactionType.set('expense');
    this.showTransactionForm.set(false);
  }
}
