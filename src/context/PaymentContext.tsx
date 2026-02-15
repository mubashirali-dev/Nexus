import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'transfer_in' | 'transfer_out';
  amount: number;
  description: string;
  date: Date;
  status: 'completed' | 'pending' | 'failed';
  otherPartyName?: string; // Sender or Receiver
}

interface PaymentContextType {
  balance: number;
  transactions: Transaction[];
  deposit: (amount: number) => void;
  withdraw: (amount: number) => void;
  transfer: (amount: number, recipientId: string, recipientName: string) => void;
  isLoading: boolean;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export const usePayment = () => {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error('usePayment must be used within a PaymentProvider');
  }
  return context;
};

export const PaymentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load mock initial data
  useEffect(() => {
    if (user) {
      // Simulate API fetch
      setTimeout(() => {
        setBalance(12500.00);
        setTransactions([
          {
            id: 't1',
            type: 'deposit',
            amount: 5000,
            description: 'Initial Deposit',
            date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
            status: 'completed',
          },
          {
            id: 't2',
            type: 'transfer_out',
            amount: 1200,
            description: 'Consultation Fee',
            date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
            status: 'completed',
            otherPartyName: 'Legal Experts Ltd',
          },
          {
            id: 't3',
            type: 'transfer_in',
            amount: 8700,
            description: 'Angel Investment Tranche 1',
            date: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
            status: 'completed',
            otherPartyName: 'Michael Rodriguez',
          }
        ]);
        setIsLoading(false);
      }, 500);
    }
  }, [user]);

  const deposit = (amount: number) => {
    setBalance(prev => prev + amount);
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'deposit',
      amount,
      description: 'Deposit to Wallet',
      date: new Date(),
      status: 'completed'
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const withdraw = (amount: number) => {
    if (amount > balance) {
      alert('Insufficient funds');
      return;
    }
    setBalance(prev => prev - amount);
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'withdrawal',
      amount,
      description: 'Withdrawal from Wallet',
      date: new Date(),
      status: 'completed'
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const transfer = (amount: number, recipientId: string, recipientName: string) => {
    if (amount > balance) {
      alert('Insufficient funds');
      return;
    }
    setBalance(prev => prev - amount);
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'transfer_out',
      amount,
      description: `Transfer to ${recipientName}`,
      date: new Date(),
      status: 'completed',
      otherPartyName: recipientName
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  return (
    <PaymentContext.Provider value={{ balance, transactions, deposit, withdraw, transfer, isLoading }}>
      {children}
    </PaymentContext.Provider>
  );
};
