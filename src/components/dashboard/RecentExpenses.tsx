import Link from 'next/link';
import { Expense } from '@/types/expense';
import { formatCurrency, formatDate } from '@/lib/utils';

interface RecentExpensesProps {
  expenses: Expense[];
}

export default function RecentExpenses({ expenses }: RecentExpensesProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No recent expenses</p>
        <Link
          href="/add"
          className="text-blue-600 hover:text-blue-700 text-sm mt-2 inline-block"
        >
          Add your first expense
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {expenses.map((expense) => (
        <div key={expense.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {expense.description}
            </p>
            <p className="text-sm text-gray-500">
              {expense.category} • {formatDate(expense.date)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900">
              {formatCurrency(expense.amount)}
            </p>
          </div>
        </div>
      ))}
      
      <div className="pt-4">
        <Link
          href="/expenses"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          View all expenses →
        </Link>
      </div>
    </div>
  );
}