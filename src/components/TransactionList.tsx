import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Card, Input, Select, Button } from './UI';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { Search, Filter, Trash2, ArrowUpRight, ArrowDownLeft, Download } from 'lucide-react';
import { exportToCSV } from '../lib/utils';

export function TransactionList() {
  const { transactions, deleteTransaction, categories } = useFinance();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchSearch = t.description?.toLowerCase().includes(search.toLowerCase()) || 
                          t.category.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === 'all' || t.type === typeFilter;
      const matchCategory = categoryFilter === 'all' || t.category === categoryFilter;
      return matchSearch && matchType && matchCategory;
    });
  }, [transactions, search, typeFilter, categoryFilter]);

  const handleExport = () => {
    if (filteredTransactions.length === 0) return;
    exportToCSV(filteredTransactions, `transactions_${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-end bg-brand-card p-6 rounded-[24px] border border-brand-border shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <div className="flex-1 w-full">
          <label className="label-caps mb-1.5 block">Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
            <Input
              placeholder="Search Ledger..."
              className="pl-10"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="w-full md:w-40">
          <label className="label-caps mb-1.5 block">Type</label>
          <Select value={typeFilter} onChange={e => setTypeFilter(e.target.value as any)}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Select>
        </div>
        <div className="w-full md:w-48">
          <label className="label-caps mb-1.5 block">Category</label>
          <Select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
            <option value="all">All Categories</option>
            {typeFilter === 'all' ? (
              <>
                <optgroup label="Income">
                  {categories.income.map(c => <option key={c} value={c}>{c}</option>)}
                </optgroup>
                <optgroup label="Expense">
                  {categories.expense.map(c => <option key={c} value={c}>{c}</option>)}
                </optgroup>
              </>
            ) : (
              categories[typeFilter].map(c => <option key={c} value={c}>{c}</option>)
            )}
          </Select>
        </div>
        <Button variant="secondary" onClick={handleExport} className="flex items-center gap-2 h-11 px-6">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-brand-border bg-brand-bg">
                <th className="px-8 py-5 label-caps">Date</th>
                <th className="px-8 py-5 label-caps">Ledger Entry</th>
                <th className="px-8 py-5 label-caps">Tags</th>
                <th className="px-8 py-5 label-caps text-right">Value</th>
                <th className="px-8 py-5 label-caps text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map(t => (
                  <tr key={t.id} className="hover:bg-brand-bg/50 transition-colors">
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-brand-muted font-medium uppercase tracking-tighter">
                      {formatDate(t.date)}
                    </td>
                    <td className="px-8 py-5 text-sm font-semibold text-brand-primary">
                      {t.description || <span className="text-zinc-300 italic font-normal">Uncategorized entry</span>}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-brand-bg text-brand-muted border border-brand-border">
                        {t.category}
                      </span>
                    </td>
                    <td className={cn(
                      "px-8 py-5 whitespace-nowrap text-base font-bold text-right tabular-nums",
                      t.type === 'income' ? "text-brand-positive" : "text-brand-primary"
                    )}>
                      <div className="flex items-center justify-end gap-1.5">
                        {t.type === 'income' ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownLeft className="w-3.5 h-3.5" />}
                        {t.type === 'expense' && '-'}
                        {formatCurrency(t.amount)}
                      </div>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-right">
                      <button 
                        onClick={() => deleteTransaction(t.id)}
                        className="p-2 text-brand-muted hover:text-brand-negative transition-colors rounded-xl hover:bg-brand-negative/5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-brand-muted font-medium italic">
                    The ledger is empty for the current view.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
