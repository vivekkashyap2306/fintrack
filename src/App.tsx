/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import { Dashboard } from './components/Dashboard';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { Card, Button } from './components/UI';
import { LayoutGrid, ListPlus, Moon, Sun, Wallet2 } from 'lucide-react';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions'>('dashboard');

  return (
    <FinanceProvider>
      <div className="flex h-screen bg-brand-bg font-sans overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-60 bg-brand-card border-r border-brand-border flex flex-col p-8 flex-shrink-0">
          <div className="flex items-center gap-2 mb-12">
            <div className="w-6 h-6 bg-brand-accent rounded-md" />
            <span className="font-bold text-xl tracking-tight text-brand-primary">Quantify</span>
          </div>

          <nav className="flex-1">
            <ul className="space-y-1">
              <li 
                onClick={() => setActiveTab('dashboard')}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-sm font-medium transition-all",
                  activeTab === 'dashboard' ? "bg-brand-accent-soft text-brand-accent" : "text-brand-muted hover:text-brand-primary"
                )}
              >
                <LayoutGrid className="w-4 h-4" />
                Dashboard
              </li>
              <li 
                onClick={() => setActiveTab('transactions')}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-sm font-medium transition-all",
                  activeTab === 'transactions' ? "bg-brand-accent-soft text-brand-accent" : "text-brand-muted hover:text-brand-primary"
                )}
              >
                <ListPlus className="w-4 h-4" />
                Transactions
              </li>
              <li className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-sm font-medium text-brand-muted hover:text-brand-primary">
                <Wallet2 className="w-4 h-4" />
                Accounts
              </li>
            </ul>
          </nav>

          <footer className="mt-auto space-y-1 pt-6 border-t border-brand-border">
            <li className="list-none flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-sm font-medium text-brand-muted hover:text-brand-primary">
              <Sun className="w-4 h-4" />
              Settings
            </li>
          </footer>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="max-w-6xl mx-auto p-10">
            <header className="flex justify-between items-center mb-10">
              <div>
                <h1 className="text-2xl font-semibold text-brand-primary">Welcome back, Alex</h1>
                <p className="label-caps mt-1 lowercase font-normal text-sm capitalize">Friday, May 1st</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-200 border border-brand-border" />
              </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
              {/* Primary Column */}
              <div className="min-w-0 space-y-8">
                {activeTab === 'dashboard' ? (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Dashboard />
                  </div>
                ) : (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <TransactionList />
                  </div>
                )}
              </div>

              {/* Secondary Column (Sidebar within Main) */}
              <div className="space-y-8">
                <TransactionForm />
                
                <Card>
                  <span className="label-caps">Financial Tip</span>
                  <p className="text-sm text-brand-muted leading-relaxed mt-4">
                    Based on your patterns, setting aside an extra $200 this month would put you 15% closer to your travel goal.
                  </p>
                  <Button variant="ghost" className="w-full mt-4 h-9">View Details</Button>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </FinanceProvider>
  );
}

