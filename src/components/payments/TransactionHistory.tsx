import React from 'react';
import { usePayment, Transaction } from '../../context/PaymentContext';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { ArrowUpRight, ArrowDownLeft, Download, Plus } from 'lucide-react';
import { format } from 'date-fns';

export const TransactionHistory: React.FC = () => {
  const { transactions } = usePayment();

  const getIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit':
      case 'transfer_in':
        return <ArrowDownLeft className="text-green-600" size={18} />;
      case 'withdrawal':
      case 'transfer_out':
        return <ArrowUpRight className="text-red-600" size={18} />;
    }
  };

  const getAmountColor = (type: Transaction['type']) => {
      switch (type) {
        case 'deposit':
        case 'transfer_in':
            return 'text-green-600';
        default:
            return 'text-gray-900';
      }
  };

  const getSign = (type: Transaction['type']) => {
    switch (type) {
        case 'deposit':
        case 'transfer_in':
            return '+';
        default:
            return '-';
      }
  };

  return (
    <Card>
      <CardHeader className="flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">Recent Transactions</h3>
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
          View All
        </button>
      </CardHeader>
      <CardBody className="p-0">
        <div className="divide-y divide-gray-100">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-full ${
                  ['deposit', 'transfer_in'].includes(transaction.type) ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {getIcon(transaction.type)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{transaction.description}</p>
                  <p className="text-xs text-gray-500">{format(transaction.date, 'MMM d, h:mm a')}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-semibold ${getAmountColor(transaction.type)}`}>
                  {getSign(transaction.type)}${transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-gray-500 capitalized">{transaction.status}</p>
              </div>
            </div>
          ))}
          
          {transactions.length === 0 && (
            <div className="p-8 text-center text-gray-500">
                No transactions yet
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  );
};
