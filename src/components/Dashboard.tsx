'use client';

import { useEffect, useState } from 'react';
import { Expense, ExpenseSummary } from '@/types/expense';
import { storageService } from '@/lib/storage';
import { calculateExpenseSummary, formatCurrency } from '@/lib/utils';
import SummaryCard from './dashboard/SummaryCard';
import RecentExpenses from './dashboard/RecentExpenses';
import CategoryChart from './dashboard/CategoryChart';
import LoadingSpinner from './ui/LoadingSpinner';
import { CurrencyDollarIcon, CalendarIcon, ChartBarIcon, ArrowTrendingUpIcon } from '@heroicons/react/24/outline';

export default function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [summary, setSummary] = useState<ExpenseSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = () => {
      try {
        const loadedExpenses = storageService.getExpenses();
        setExpenses(loadedExpenses);
        setSummary(calculateExpenseSummary(loadedExpenses));
      } catch (error) {
        console.error('Error loading expenses:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No expense data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1 sm:mt-0">
          Track your expenses and spending patterns
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(summary.totalExpenses)}
          icon={CurrencyDollarIcon}
          trend={`${expenses.length} transactions`}
          color="blue"
        />
        <SummaryCard
          title="This Month"
          value={formatCurrency(summary.monthlyTotal)}
          icon={CalendarIcon}
          trend="Current month"
          color="green"
        />
        <SummaryCard
          title="Categories"
          value={summary.topCategories.length.toString()}
          icon={ChartBarIcon}
          trend="Active categories"
          color="purple"
        />
        <SummaryCard
          title="Avg per Transaction"
          value={formatCurrency(expenses.length > 0 ? summary.totalExpenses / expenses.length : 0)}
          icon={ArrowTrendingUpIcon}
          trend="Average amount"
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Spending by Category</h2>
          <CategoryChart data={summary.topCategories} />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Expenses</h2>
          <RecentExpenses expenses={expenses.slice(0, 5)} />
        </div>
      </div>
    </div>
  );
}