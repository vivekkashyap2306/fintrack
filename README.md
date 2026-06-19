# FinTrack - Personal Finance Manager

FinTrack is a clean, minimal, and highly efficient personal finance tracker built with React. It allows users to manage their income and expenses with real-time data visualization and a professional ledger-style interface.

## 🚀 Features

- **Ledger Management**: Full CRUD operations for income and expense transactions.
- **Real-time Dashboard**: 
  - Dynamic balance tracking.
  - Category-based expense distribution (Pie Chart).
  - Monthly income vs. expense comparison (Bar Chart).
- **Advanced Filtering**: Search by description/category and filter by type or tag.
- **Data Persistence**: Automatic saving to `localStorage`.
- **Export Capabilities**: Download your financial records as CSV for external analysis.
- **Modular Design**: Built with a "Clean Utility / Minimal" aesthetic using Tailwind CSS.
- **Responsive Navigation**: Sidebar-based layout optimized for desktop and mobile efficiency.

## 🛠 Tech Stack

- **Framework**: React 19 (TypeScript)
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: Date-fns
- **Utilities**: clsx, tailwind-merge
- **State Management**: React Context API (custom `useFinance` hook)

## 📦 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Installation

1. Clone the repository or download the source code.
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

### Build

Create a production-ready build:
```bash
npm run build
```

## 📂 Project Structure

- `src/components/`: Reusable UI components and feature-specific sections (Dashboard, Form, List).
- `src/context/`: Finance state management logic.
- `src/lib/`: Helper utilities for formatting and exports.
- `src/types.ts`: Global TypeScript definitions.

## 📝 License

This project is licensed under the Apache-2.0 License.
