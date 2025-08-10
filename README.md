# Expense Tracker

> **Note**: This project was developed using [Claude Code](https://github.com/anthropics/claude-code)

A modern, professional NextJS expense tracking application for managing personal finances. Built with TypeScript, Tailwind CSS, and featuring a clean, intuitive interface.

## 🌟 Features

### Core Functionality
- **Add Expenses**: Create expense entries with date, amount, category, and description
- **View & Manage**: Clean, organized expense list with search and filtering
- **Categories**: Pre-defined categories (Food, Transportation, Entertainment, Shopping, Bills, Other)
- **Data Persistence**: Uses localStorage for demo purposes
- **CRUD Operations**: Full Create, Read, Update, Delete functionality

### Dashboard & Analytics
- **Summary Cards**: Total expenses, monthly spending, category count, and averages
- **Visual Charts**: Interactive pie chart showing spending by category
- **Recent Expenses**: Quick view of latest transactions
- **Filtering**: Filter by date range, category, and search terms

### User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Form Validation**: Comprehensive input validation with helpful error messages
- **Loading States**: Visual feedback during operations
- **Error Handling**: Graceful error handling with user-friendly messages
- **Export Functionality**: Download expense data as CSV files

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **Modern UI**: Clean, professional design with Tailwind CSS
- **Mobile-First**: Responsive navigation and touch-friendly interface
- **Accessibility**: Semantic HTML and ARIA labels
- **Performance**: Optimized with Next.js 14 and App Router

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository** (or use the existing project)
   ```bash
   cd expense-tracker-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   
   For local development:
   ```bash
   npm run dev
   ```
   
   For container/devcontainer development:
   ```bash
   npm run dev -- --hostname 0.0.0.0 --port 3000
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
# Build the application
npm run build

# Start the production server
npm start
```

## 📱 How to Use

### Dashboard
- View your expense summary with total spending, monthly totals, and category breakdowns
- See visual charts of your spending patterns
- Quick access to recent expenses

### Adding Expenses
1. Click "Add Expense" in the navigation or dashboard
2. Fill in the required fields:
   - **Amount**: Enter the expense amount (e.g., 25.99)
   - **Category**: Select from predefined categories
   - **Description**: Add a brief description (e.g., "Lunch at restaurant")
   - **Date**: Select the expense date
3. Click "Add Expense" to save

### Managing Expenses
- **View All**: Navigate to the "Expenses" page to see all transactions
- **Search**: Use the search bar to find specific expenses
- **Filter**: Filter by category, date range, or search terms
- **Sort**: Click column headers to sort by date, amount, category, or description
- **Edit**: Click the edit icon to modify an expense
- **Delete**: Click the delete icon to remove an expense (with confirmation)

### Exporting Data
- From the expenses page, click "Export" to download your data as a CSV file
- The export includes all currently filtered expenses
- File format: Date, Amount, Category, Description

## 🏗️ Technical Architecture

### Project Structure
```
src/
├── app/                    # Next.js app router pages
│   ├── add/               # Add expense page
│   ├── expenses/          # Expenses list page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Dashboard page
├── components/            # React components
│   ├── dashboard/         # Dashboard-specific components
│   ├── layout/           # Layout components
│   └── ui/               # Reusable UI components
├── lib/                  # Utilities and services
│   ├── storage.ts        # localStorage service
│   └── utils.ts          # Helper functions
└── types/                # TypeScript definitions
    ├── expense.ts        # Expense-related types
    └── ui.ts             # UI-related types
```

### Key Technologies
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type safety and better developer experience
- **Tailwind CSS**: Utility-first CSS framework
- **Heroicons**: Beautiful SVG icons
- **Recharts**: Interactive charts and data visualization
- **date-fns**: Date manipulation utilities

### Data Storage
- **localStorage**: Client-side persistence for demo purposes
- **Data Structure**: Expenses stored as JSON array with full metadata
- **Backup**: Export/import functionality via CSV

## 🧪 Testing Features

### Manual Testing Checklist

1. **Dashboard**
   - [ ] Summary cards display correct calculations
   - [ ] Charts render properly with data
   - [ ] Recent expenses show latest entries
   - [ ] Navigation works on all screen sizes

2. **Add Expense**
   - [ ] Form validation works for all fields
   - [ ] Date picker functions correctly
   - [ ] Category selection works
   - [ ] Success/error messages display
   - [ ] Data persists after submission

3. **Expense List**
   - [ ] All expenses display correctly
   - [ ] Search functionality works
   - [ ] Filtering by category and date works
   - [ ] Sorting by columns works
   - [ ] Edit functionality works
   - [ ] Delete with confirmation works
   - [ ] Export generates CSV file

4. **Responsive Design**
   - [ ] Mobile navigation toggles properly
   - [ ] Tables are scrollable on mobile
   - [ ] Forms are usable on small screens
   - [ ] Cards stack appropriately

5. **Error Handling**
   - [ ] Invalid form inputs show helpful errors
   - [ ] Network errors are handled gracefully
   - [ ] Empty states display properly

## 🔧 Customization

### Adding New Categories
Edit `src/types/expense.ts`:
```typescript
export type ExpenseCategory = 
  | 'Food'
  | 'Transportation' 
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Other'
  | 'YourNewCategory'; // Add here

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  // ... existing categories
  'YourNewCategory' // Add here
];
```

### Changing Colors
Modify the color classes in components or update the Tailwind configuration.

### Adding New Fields
1. Update the `Expense` interface in `src/types/expense.ts`
2. Update the form in `src/components/ExpenseForm.tsx`
3. Update the display components as needed

## 🚀 Deployment

The application can be deployed to any platform that supports Next.js:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Docker containers**

## 📄 License

This project is created for demonstration purposes. Feel free to use and modify as needed.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**