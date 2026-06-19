import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card } from './UI';
import { formatCurrency, cn } from '../lib/utils';
import { TrendingUp, TrendingDown, Wallet, PieChart as PieChartIcon, BarChart3 } from 'lucide-react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { format, subMonths, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

const COLORS = ['#10b981', '#f43f5e', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#14b8a6'];

export function Dashboard() {
  const { summary, transactions } = useFinance();

  // Data for Category Pie Chart (Expenses)
  const categoryData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const totals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(totals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => (b.value as number) - (a.value as number));
  }, [transactions]);

  // Data for Monthly Growth Bar Chart (Last 6 months)
  const monthlyData = useMemo(() => {
    const data = [];
    for (let i = 5; i >= 0; i--) {
      const monthDate = subMonths(new Date(), i);
      const monthStart = startOfMonth(monthDate);
      const monthEnd = endOfMonth(monthDate);
      
      const monthTransactions = transactions.filter(t => 
        isWithinInterval(new Date(t.date), { start: monthStart, end: monthEnd })
      );

      const income = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const expenses = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      data.push({
        name: format(monthDate, 'MMM'),
        income,
        expenses,
      });
    }
    return data;
  }, [transactions]);

  return (
    <div className="space-y-8">
      {/* Summary Card */}
      <Card className="p-8">
        <span className="label-caps">Total Balance</span>
        <div className={cn(
          "big-stat my-2",
          summary.balance >= 0 ? "text-brand-primary" : "text-brand-negative"
        )}>
          {formatCurrency(summary.balance)}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className="p-6 bg-brand-bg rounded-2xl border border-brand-border">
            <span className="label-caps">Monthly Income</span>
            <div className="text-xl font-semibold mt-2 text-brand-positive">
              {formatCurrency(summary.totalIncome)}
            </div>
            <div className="text-xs font-medium text-brand-positive mt-1">+8.4% this month</div>
          </div>
          <div className="p-6 bg-brand-bg rounded-2xl border border-brand-border">
            <span className="label-caps">Monthly Expenses</span>
            <div className="text-xl font-semibold mt-2 text-brand-negative">
              {formatCurrency(summary.totalExpenses)}
            </div>
            <div className="text-xs font-medium text-brand-muted mt-1">24% of budget used</div>
          </div>
        </div>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="h-[420px] flex flex-col p-8">
          <div className="flex items-center justify-between mb-8">
            <span className="label-caps flex items-center gap-2">
              <PieChartIcon className="w-3.5 h-3.5" />
              Category distribution
            </span>
          </div>
          <div className="flex-1 min-h-0">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '16px', 
                      border: '1px solid #E4E4E7',
                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.05)',
                      padding: '12px'
                    }}
                    formatter={(value: any) => formatCurrency(Number(value) || 0)}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36} 
                    iconType="circle"
                    formatter={(value) => <span className="text-xs font-medium text-brand-muted">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-brand-muted italic text-sm">
                No expense data recorded
              </div>
            )}
          </div>
        </Card>

        <Card className="h-[420px] flex flex-col p-8">
          <div className="flex items-center justify-between mb-8">
            <span className="label-caps flex items-center gap-2">
              <BarChart3 className="w-3.5 h-3.5" />
              Monthly Comparison
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#71717A', fontWeight: 500 }} 
                  dy={10}
                />
                <YAxis hide />
                 <Tooltip 
                   cursor={{ fill: '#f8f9fa' }}
                   contentStyle={{ 
                     borderRadius: '16px', 
                     border: '1px solid #E4E4E7',
                     boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.05)',
                     padding: '12px'
                   }}
                   formatter={(value: any) => formatCurrency(Number(value) || 0)}
                 />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  iconType="circle"
                  formatter={(value) => <span className="text-xs font-medium text-brand-muted">{value}</span>}
                />
                <Bar dataKey="income" name="Income" fill="#2563EB" radius={[6, 6, 0, 0]} barSize={32} />
                <Bar dataKey="expenses" name="Expenses" fill="#E4E4E7" radius={[6, 6, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
