import React, { useState, useEffect } from 'react';
import { fetchDashboardData } from '../services/mockApi';
import type { Account, Transaction, Page } from '../types';
import { TransactionType } from '../types';
import Card from './common/Card';
import Button from './common/Button';

interface DashboardProps {
  setCurrentPage: (page: Page) => void;
}

const BalanceCard: React.FC<{ account: Account | null }> = ({ account }) => (
    <Card className="bg-gradient-to-br from-primary to-secondary text-white">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-lg text-dark-text">Total Balance</p>
                <p className="text-4xl font-bold">
                    ${account?.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) ?? 'Loading...'}
                </p>
            </div>
            <div className="text-right">
                <p className="text-sm text-dark-text">Account Number</p>
                <p className="font-mono">{account?.accountNumber}</p>
            </div>
        </div>
    </Card>
);

const TransactionItem: React.FC<{ tx: Transaction }> = ({ tx }) => (
    <div className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
        <div className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${tx.type === TransactionType.INCOME ? 'bg-green-100' : 'bg-red-100'}`}>
                {tx.type === TransactionType.INCOME ?
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg> :
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                }
            </div>
            <div>
                <p className="font-semibold text-gray-800">{tx.description}</p>
                <p className="text-sm text-gray-500">{tx.date}</p>
            </div>
        </div>
        <p className={`font-bold ${tx.type === TransactionType.INCOME ? 'text-green-500' : 'text-gray-800'}`}>
            {tx.type === TransactionType.INCOME ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
        </p>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ setCurrentPage }) => {
    const [account, setAccount] = useState<Account | null>(null);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const data = await fetchDashboardData();
            setAccount(data.account);
            setTransactions(data.recentTransactions);
            setLoading(false);
        };
        loadData();
    }, []);

    if (loading) {
        return <div className="text-center p-10">Loading Dashboard...</div>;
    }

    return (
        <div className="space-y-8">
            <BalanceCard account={account} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-2">
                    <h3 className="text-xl font-bold text-primary mb-4">Recent Transactions</h3>
                    <div className="space-y-2">
                        {transactions.map(tx => <TransactionItem key={tx.id} tx={tx} />)}
                    </div>
                </Card>
                <Card>
                    <h3 className="text-xl font-bold text-primary mb-4">Quick Actions</h3>
                    <div className="space-y-4">
                        <Button variant="primary" className="w-full" onClick={() => setCurrentPage('Payments')}>Send Money</Button>
                        <Button variant="secondary" className="w-full" onClick={() => setCurrentPage('Payments')}>Pay Bills</Button>
                        <Button variant="outline" className="w-full" onClick={() => setCurrentPage('Loans')}>Apply for Loan</Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
