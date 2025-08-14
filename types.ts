export type Page = 'Dashboard' | 'Cards' | 'Loans' | 'Payments' | 'Settings';

export interface User {
  name: string;
  avatarUrl: string;
}

export interface Account {
  balance: number;
  accountNumber: string;
}

export enum CardType {
  VIRTUAL = 'Virtual',
  PHYSICAL = 'Physical',
}

export enum CardStatus {
  ACTIVE = 'Active',
  FROZEN = 'Frozen',
  DEACTIVATED = 'Deactivated',
}

export interface Card {
  id: string;
  type: CardType;
  lastFour: string;
  expiry: string;
  status: CardStatus;
  spendingLimit: number;
  spent: number;
}

export enum TransactionType {
  INCOME = 'Income',
  EXPENSE = 'Expense',
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: TransactionType;
  category: string;
}

export enum LoanStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  REPAID = 'Repaid',
  DEFAULTED = 'Defaulted',
}

export interface Loan {
  id: string;
  amount: number;
  dueDate: string;
  status: LoanStatus;
  repaidAmount: number;
}

export interface Notification {
  id: string;
  message: string;
  date: string;
  read: boolean;
}
