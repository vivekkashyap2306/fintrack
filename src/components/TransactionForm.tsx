import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { Button, Input, Select, Card } from './UI';
import { TransactionType } from '../types';
import { cn } from '../lib/utils';

export function TransactionForm() {
  const { addTransaction, categories } = useFinance();
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense' as TransactionType,
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.category || !formData.date) return;

    addTransaction({
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: formData.date,
      type: formData.type,
      description: formData.description,
    });

    setFormData({
      amount: '',
      category: '',
      date: new Date().toISOString().split('T')[0],
      type: 'expense',
      description: '',
    });
  };

  return (
    <Card className="w-full p-8 text-brand-primary">
      <span className="label-caps mb-6 block">Add Transaction</span>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex gap-2 p-1 bg-brand-bg border border-brand-border rounded-xl">
          <button
            type="button"
            onClick={() => setFormData(f => ({ ...f, type: 'expense', category: '' }))}
            className={cn(
              "flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all",
              formData.type === 'expense' ? "bg-white shadow-sm text-brand-accent" : "text-brand-muted opacity-60"
            )}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setFormData(f => ({ ...f, type: 'income', category: '' }))}
            className={cn(
              "flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all",
              formData.type === 'income' ? "bg-white shadow-sm text-brand-accent" : "text-brand-muted opacity-60"
            )}
          >
            Income
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="label-caps mb-1.5 block">Amount</label>
            <Input
              type="number"
              placeholder="0.00"
              value={formData.amount}
              onChange={e => setFormData(prev => ({ ...prev, amount: e.target.value }))}
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div>
            <label className="label-caps mb-1.5 block">Category</label>
            <Select
              value={formData.category}
              onChange={e => setFormData(prev => ({ ...prev, category: e.target.value }))}
              required
            >
              <option value="" disabled>Select category</option>
              {categories[formData.type].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Select>
          </div>

          <div>
            <label className="label-caps mb-1.5 block">Date</label>
            <Input
              type="date"
              value={formData.date}
              onChange={e => setFormData(prev => ({ ...prev, date: e.target.value }))}
              required
            />
          </div>

          <div>
            <label className="label-caps mb-1.5 block">Description</label>
            <Input
              type="text"
              placeholder="Add details..."
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>
        </div>

        <Button type="submit" className="w-full py-4 rounded-2xl h-14 font-bold uppercase tracking-widest text-xs mt-2">
          Add to Ledger
        </Button>
      </form>
    </Card>
  );
}
