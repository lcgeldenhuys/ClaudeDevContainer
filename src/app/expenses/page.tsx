import ExpenseList from '@/components/ExpenseList';
import Layout from '@/components/layout/Layout';

export default function ExpensesPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">All Expenses</h1>
            <p className="text-gray-600 mt-1">
              View, search, and manage your expense records
            </p>
          </div>
        </div>
        
        <ExpenseList />
      </div>
    </Layout>
  );
}