import { Expense } from '@/types/expense';

const EXPENSES_STORAGE_KEY = 'expense-tracker-expenses';

export const storageService = {
  getExpenses(): Expense[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const data = localStorage.getItem(EXPENSES_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading expenses from localStorage:', error);
      return [];
    }
  },

  saveExpenses(expenses: Expense[]): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error saving expenses to localStorage:', error);
      throw new Error('Failed to save expenses. Storage might be full.');
    }
  },

  addExpense(expense: Expense): void {
    const expenses = this.getExpenses();
    expenses.push(expense);
    this.saveExpenses(expenses);
  },

  updateExpense(updatedExpense: Expense): void {
    const expenses = this.getExpenses();
    const index = expenses.findIndex(exp => exp.id === updatedExpense.id);
    
    if (index !== -1) {
      expenses[index] = updatedExpense;
      this.saveExpenses(expenses);
    } else {
      throw new Error('Expense not found');
    }
  },

  deleteExpense(id: string): void {
    const expenses = this.getExpenses();
    const filteredExpenses = expenses.filter(exp => exp.id !== id);
    this.saveExpenses(filteredExpenses);
  },

  exportToCsv(expenses: Expense[]): string {
    if (expenses.length === 0) return '';

    const headers = ['Date', 'Amount', 'Category', 'Description'];
    const csvContent = [
      headers.join(','),
      ...expenses.map(expense => [
        expense.date,
        expense.amount.toString(),
        expense.category,
        `"${expense.description.replace(/"/g, '""')}"`
      ].join(','))
    ].join('\n');

    return csvContent;
  },

  downloadCsv(expenses: Expense[], filename: string = 'expenses.csv'): void {
    const csvContent = this.exportToCsv(expenses);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  }
};