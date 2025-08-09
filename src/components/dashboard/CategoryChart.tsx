'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ExpenseCategory } from '@/types/expense';

interface CategoryChartProps {
  data: Array<{
    category: ExpenseCategory;
    amount: number;
    percentage: number;
  }>;
}

const COLORS = {
  Food: '#3B82F6',
  Transportation: '#10B981',
  Entertainment: '#8B5CF6',
  Shopping: '#F59E0B',
  Bills: '#EF4444',
  Other: '#6B7280'
};

export default function CategoryChart({ data }: CategoryChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">No category data available</p>
      </div>
    );
  }

  const chartData = data.map(item => ({
    name: item.category,
    value: item.amount,
    percentage: item.percentage
  }));

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={COLORS[entry.name as ExpenseCategory] || '#6B7280'} 
              />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [
              `$${value.toFixed(2)}`,
              'Amount'
            ]}
            labelFormatter={(label) => `Category: ${label}`}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}