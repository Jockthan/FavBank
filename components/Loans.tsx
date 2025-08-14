
import React, { useState, useEffect, useCallback } from 'react';
import { fetchLoans, applyForLoan } from '../services/mockApi';
import type { Loan } from '../types';
import { LoanStatus } from '../types';
import Card from './common/Card';
import Button from './common/Button';

const LoanItem: React.FC<{ loan: Loan }> = ({ loan }) => {
    const progress = (loan.repaidAmount / loan.amount) * 100;
    
    const statusColor = {
        [LoanStatus.APPROVED]: 'bg-green-500',
        [LoanStatus.PENDING]: 'bg-yellow-500',
        [LoanStatus.REPAID]: 'bg-blue-500',
        [LoanStatus.DEFAULTED]: 'bg-red-500',
    };

    return (
        <Card className="mb-4">
            <div className="flex flex-wrap justify-between items-center">
                <div>
                    <p className="text-lg font-bold text-primary">${loan.amount.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">Due: {loan.dueDate}</p>
                </div>
                <div className={`px-3 py-1 text-sm font-semibold text-white rounded-full ${statusColor[loan.status]}`}>
                    {loan.status}
                </div>
            </div>
            <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Progress</span>
                    <span>${loan.repaidAmount.toLocaleString()} / ${loan.amount.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-accent h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                </div>
            </div>
        </Card>
    );
};

const Loans: React.FC = () => {
    const [loans, setLoans] = useState<Loan[]>([]);
    const [loading, setLoading] = useState(true);
    const [loanAmount, setLoanAmount] = useState('');
    const [isApplying, setIsApplying] = useState(false);

    const loadLoans = useCallback(async () => {
        setLoading(true);
        const fetchedLoans = await fetchLoans();
        setLoans(fetchedLoans);
        setLoading(false);
    }, []);

    useEffect(() => {
        loadLoans();
    }, [loadLoans]);

    const handleApply = async (e: React.FormEvent) => {
        e.preventDefault();
        const amount = parseFloat(loanAmount);
        if (isNaN(amount) || amount <= 0) {
            alert('Please enter a valid amount');
            return;
        }
        setIsApplying(true);
        await applyForLoan(amount);
        setLoanAmount('');
        setIsApplying(false);
        loadLoans();
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
                <h2 className="text-3xl font-bold text-primary mb-6">Your Loans</h2>
                {loading ? (
                    <p>Loading loans...</p>
                ) : loans.length > 0 ? (
                    loans.map(loan => <LoanItem key={loan.id} loan={loan} />)
                ) : (
                    <Card><p>You have no active loans.</p></Card>
                )}
            </div>
            <div>
                <Card>
                    <h3 className="text-xl font-bold text-primary mb-4">Apply for a New Loan</h3>
                    <form onSubmit={handleApply} className="space-y-4">
                        <div>
                            <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Loan Amount</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span className="text-gray-500 sm:text-sm">$</span>
                                </div>
                                <input
                                    type="number"
                                    name="amount"
                                    id="amount"
                                    className="focus:ring-secondary focus:border-secondary block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                                    placeholder="0.00"
                                    value={loanAmount}
                                    onChange={(e) => setLoanAmount(e.target.value)}
                                    disabled={isApplying}
                                />
                            </div>
                        </div>
                        <Button type="submit" className="w-full" disabled={isApplying}>
                            {isApplying ? 'Submitting...' : 'Apply Now'}
                        </Button>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default Loans;
