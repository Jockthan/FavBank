
import React, { useState } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { makeTransaction } from '../services/mockApi';

enum PaymentType {
    TRANSFER = 'Transfer',
    BILL = 'Bill',
    AIRTIME = 'Airtime',
}

const PaymentForm: React.FC<{ type: PaymentType, onSuccess: () => void }> = ({ type, onSuccess }) => {
    const [amount, setAmount] = useState('');
    const [recipient, setRecipient] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const numAmount = parseFloat(amount);
        if (isNaN(numAmount) || numAmount <= 0 || !recipient) {
            setError('Please fill in all fields with valid values.');
            return;
        }

        setError('');
        setIsProcessing(true);
        try {
            const description = `${type} to ${recipient}`;
            const category = type === PaymentType.TRANSFER ? 'Transfers' : 'Utilities';
            await makeTransaction(description, numAmount, category);
            setAmount('');
            setRecipient('');
            onSuccess();
        } catch (err) {
            setError('Transaction failed. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    const getRecipientLabel = () => {
        switch (type) {
            case PaymentType.TRANSFER: return 'Recipient Account Number';
            case PaymentType.BILL: return 'Biller Name / ID';
            case PaymentType.AIRTIME: return 'Phone Number';
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor={`recipient-${type}`} className="block text-sm font-medium text-gray-700">
                    {getRecipientLabel()}
                </label>
                <input
                    type="text"
                    id={`recipient-${type}`}
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-secondary focus:border-secondary sm:text-sm"
                    placeholder={getRecipientLabel()}
                />
            </div>
            <div>
                <label htmlFor={`amount-${type}`} className="block text-sm font-medium text-gray-700">Amount</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 sm:text-sm">$</span>
                    </div>
                    <input
                        type="number"
                        id={`amount-${type}`}
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="focus:ring-secondary focus:border-secondary block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                        placeholder="0.00"
                    />
                </div>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button type="submit" className="w-full" disabled={isProcessing}>
                {isProcessing ? 'Processing...' : `Complete ${type}`}
            </Button>
        </form>
    );
};

const Transfers: React.FC = () => {
    const [activeTab, setActiveTab] = useState<PaymentType>(PaymentType.TRANSFER);
    const [showSuccess, setShowSuccess] = useState(false);
    
    const handleSuccess = () => {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    const tabs: PaymentType[] = [PaymentType.TRANSFER, PaymentType.BILL, PaymentType.AIRTIME];

    return (
        <div>
            <h2 className="text-3xl font-bold text-primary mb-6">Payments & Transfers</h2>
            <Card>
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`${
                                    activeTab === tab
                                        ? 'border-accent text-primary'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>
                <div className="pt-6">
                    {showSuccess && (
                        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
                            <strong className="font-bold">Success!</strong>
                            <span className="block sm:inline"> Your transaction was completed.</span>
                        </div>
                    )}
                    <PaymentForm type={activeTab} onSuccess={handleSuccess} />
                </div>
            </Card>
        </div>
    );
};

export default Transfers;
