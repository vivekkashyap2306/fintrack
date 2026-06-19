/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  date: string;
  type: TransactionType;
  description?: string;
  createdAt: number;
}

export interface Summary {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Gifts', 'Other Income'],
  expense: ['Food', 'Transportation', 'Housing', 'Utilities', 'Entertainment', 'Shopping', 'Health', 'Travel', 'Education', 'Other Expense'],
};

export const DEFAULT_CURRENCY = 'USD';
