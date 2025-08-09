import ExpenseForm from '@/components/ExpenseForm';
import Layout from '@/components/layout/Layout';

export default function AddExpensePage() {
  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Add New Expense</h1>
          <p className="text-gray-600 mt-2">
            Track your spending by adding a new expense entry.
          </p>
        </div>
        
        <div className="bg-white shadow-sm rounded-lg border border-gray-200 p-6">
          <ExpenseForm />
        </div>
      </div>
    </Layout>
  );
}