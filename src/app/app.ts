import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

interface Transaction {
  id: number;
  title: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
}

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('money-track');

  transactions = signal<Transaction[]>([
    { id: 1, title: 'Salary', category: 'Income', amount: 2000, type: 'income', date: 'Today' },
    { id: 2, title: 'Groceries', category: 'Food', amount: 85, type: 'expense', date: 'Yesterday' },
    { id: 3, title: 'Entertainment', category: 'Leisure', amount: 45, type: 'expense', date: 'Yesterday' }
  ]);

  showTransactionForm = signal(false);
  transactionType = signal<'income' | 'expense'>('expense');
  transactionTitle = signal('');
  transactionCategory = signal('Other');
  transactionAmount = signal<number | null>(null);

  get totalIncome(): number {
    return this.transactions()
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  get totalExpenses(): number {
    return this.transactions()
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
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

    if (!title || amount === null || amount <= 0) return;

    const newTransaction: Transaction = {
      id: Date.now(),
      title,
      category: this.transactionCategory(),
      amount,
      type: this.transactionType(),
      date: new Date().toLocaleDateString()
    };

    this.transactions.update(current => [newTransaction, ...current]);

    this.transactionTitle.set('');
    this.transactionCategory.set('Other');
    this.transactionAmount.set(null);
    this.transactionType.set('expense');
    this.showTransactionForm.set(false);
  }
}