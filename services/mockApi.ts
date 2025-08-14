import type { User, Account, Card, Transaction, Loan, Notification } from '../types';
import { CardType, CardStatus, TransactionType, LoanStatus } from '../types';

// --- MOCK DATA ---
const mockUser: User = {
  name: 'Alex Doe',
  avatarUrl: `https://i.pravatar.cc/150?u=alexdoe`,
};

const mockAccount: Account = {
  balance: 25480.5,
  accountNumber: '**** **** **** 3456',
};

let mockCards: Card[] = [
  {
    id: 'c1',
    type: CardType.VIRTUAL,
    lastFour: '1234',
    expiry: '12/26',
    status: CardStatus.ACTIVE,
    spendingLimit: 5000,
    spent: 1250.75,
  },
  {
    id: 'c2',
    type: CardType.PHYSICAL,
    lastFour: '5678',
    expiry: '08/25',
    status: CardStatus.FROZEN,
    spendingLimit: 10000,
    spent: 8500,
  },
];

let mockTransactions: Transaction[] = [
  { id: 't1', description: 'Netflix Subscription', amount: -15.99, date: '2024-07-28', type: TransactionType.EXPENSE, category: 'Entertainment' },
  { id: 't2', description: 'Salary Deposit', amount: 2500, date: '2024-07-25', type: TransactionType.INCOME, category: 'Income' },
  { id: 't3', description: 'Grocery Shopping', amount: -85.4, date: '2024-07-24', type: TransactionType.EXPENSE, category: 'Food' },
  { id: 't4', description: 'Utility Bill Payment', amount: -120.0, date: '2024-07-22', type: TransactionType.EXPENSE, category: 'Bills' },
  { id: 't5', description: 'Airtime Top-up', amount: -10.0, date: '2024-07-21', type: TransactionType.EXPENSE, category: 'Utilities' },
];

let mockLoans: Loan[] = [
  { id: 'l1', amount: 5000, dueDate: '2024-12-31', status: LoanStatus.APPROVED, repaidAmount: 1500 },
];

const mockNotifications: Notification[] = [
  { id: 'n1', message: 'Your loan application for $5,000 has been approved.', date: '2024-07-28', read: false },
  { id: 'n2', message: 'A new virtual card has been created successfully.', date: '2024-07-27', read: false },
  { id: 'n3', message: 'Your payment of $120.00 for utility bills was successful.', date: '2024-07-22', read: true },
  { id: 'n4', message: 'Welcome to FAV Bank! Your account is all set up.', date: '2024-07-20', read: true },
];

// --- API SIMULATION ---
const simulateDelay = <T,>(data: T): Promise<T> =>
  new Promise(resolve => setTimeout(() => resolve(JSON.parse(JSON.stringify(data))), 500));

export const login = async (email: string, password: string): Promise<{ success: boolean }> => {
  // Mock login check
  if (email === 'alex@fav.com' && password === 'password') {
    return simulateDelay({ success: true });
  }
  return simulateDelay({ success: false });
};

export const fetchDashboardData = async () => {
  return simulateDelay({
    user: mockUser,
    account: mockAccount,
    recentTransactions: mockTransactions.slice(0, 3),
  });
};

export const fetchNotifications = async (): Promise<Notification[]> => {
    return simulateDelay(mockNotifications);
}

export const fetchCards = async () => {
  return simulateDelay(mockCards);
};

export const createVirtualCard = async (): Promise<Card> => {
    const newCard: Card = {
        id: `c${Date.now()}`,
        type: CardType.VIRTUAL,
        lastFour: String(Math.floor(1000 + Math.random() * 9000)),
        expiry: `12/${new Date().getFullYear() + 3 - 2000}`,
        status: CardStatus.ACTIVE,
        spendingLimit: 2000,
        spent: 0,
    };
    mockCards.push(newCard);
    return simulateDelay(newCard);
};

export const updateCardStatus = async (cardId: string, status: CardStatus): Promise<Card> => {
    const cardIndex = mockCards.findIndex(c => c.id === cardId);
    if (cardIndex > -1) {
        mockCards[cardIndex].status = status;
        return simulateDelay(mockCards[cardIndex]);
    }
    throw new Error('Card not found');
};

export const updateCardLimit = async (cardId: string, limit: number): Promise<Card> => {
    const cardIndex = mockCards.findIndex(c => c.id === cardId);
    if (cardIndex > -1) {
        mockCards[cardIndex].spendingLimit = limit;
        return simulateDelay(mockCards[cardIndex]);
    }
    throw new Error('Card not found');
};

export const fetchLoans = async () => {
  return simulateDelay(mockLoans);
};

export const applyForLoan = async (amount: number): Promise<Loan> => {
  const newLoan: Loan = {
    id: `l${Date.now()}`,
    amount,
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: LoanStatus.PENDING,
    repaidAmount: 0,
  };
  mockLoans.push(newLoan);
  // Simulate approval
  setTimeout(() => {
    const idx = mockLoans.findIndex(l => l.id === newLoan.id);
    if (idx > -1) mockLoans[idx].status = LoanStatus.APPROVED;
  }, 3000);
  return simulateDelay(newLoan);
};

export const makeTransaction = async (description: string, amount: number, category: string): Promise<Transaction> => {
    const newTransaction: Transaction = {
        id: `t${Date.now()}`,
        description,
        amount: -amount,
        date: new Date().toISOString().split('T')[0],
        type: TransactionType.EXPENSE,
        category,
    };
    mockTransactions.unshift(newTransaction);
    mockAccount.balance -= amount;
    return simulateDelay(newTransaction);
}
