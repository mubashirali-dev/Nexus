import React, { useState } from 'react';
import { Card, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { WalletCard } from '../../components/payments/WalletCard';
import { TransactionHistory } from '../../components/payments/TransactionHistory';
import { TransferModal } from '../../components/payments/TransferModal';
import { DepositModal } from '../../components/payments/DepositModal';
import { WithdrawModal } from '../../components/payments/WithdrawModal';
import { Download, ArrowDownLeft, Send, Landmark, ArrowUpRight } from 'lucide-react';

import { Walkthrough } from '../../components/ui/Walkthrough';

export const PaymentsPage: React.FC = () => {
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);

  const steps = [
    {
      target: 'body',
      content: 'Welcome to Payments! Manage your business finances here.',
      placement: 'center' as const,
    },
    {
      target: '#wallet-card',
      content: 'View your total balance and copy your wallet address.',
    },
    {
      target: '#header-actions',
      content: 'Quickly export data or initiate a new transfer.',
    },
    {
      target: '#quick-actions',
      content: 'Access common actions like Deposit, Transfer, and Withdraw.',
    },
    {
      target: '#transaction-history',
      content: 'Review your recent transactions and their status.',
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <Walkthrough steps={steps} pageKey="payments" />
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments & Finance</h1>
          <p className="text-gray-600">Manage your wallet, transactions, and funding</p>
        </div>
        <div id="header-actions" className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
            <Button variant="outline" leftIcon={<Download size={18} />} className="justify-center">
                Export
            </Button>
            <Button onClick={() => setIsTransferOpen(true)} leftIcon={<ArrowUpRight size={18} />} className="justify-center">
                New Transfer
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Wallet & Quick Actions */}
        <div className="lg:col-span-1 space-y-6">
            <div id="wallet-card">
                <WalletCard 
                  onDeposit={() => setIsDepositOpen(true)} 
                  onTransfer={() => setIsTransferOpen(true)} 
                />
            </div>
            
            <Card id="quick-actions">
                <CardBody>
                    <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button 
                            className="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-gray-100 group"
                            onClick={() => setIsDepositOpen(true)}
                        >
                            <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-2 group-hover:bg-green-600 group-hover:text-white transition-colors">
                                <ArrowDownLeft size={20} />
                            </div>
                            <span className="text-xs font-medium text-gray-700">Deposit</span>
                        </button>

                        <button 
                            onClick={() => setIsTransferOpen(true)}
                            className="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-gray-100 group"
                        >
                            <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mb-2 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                <Send size={20} />
                            </div>
                            <span className="text-xs font-medium text-gray-700">Transfer</span>
                        </button>
                        
                        <button 
                             onClick={() => setIsWithdrawOpen(true)}
                            className="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-gray-100 group"
                        >
                            <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-2 group-hover:bg-red-600 group-hover:text-white transition-colors">
                                <Landmark size={20} />
                            </div>
                            <span className="text-xs font-medium text-gray-700">Withdraw</span>
                        </button>
                       <button className="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-50 hover:bg-white hover:shadow-md transition-all border border-gray-100 group">
                            <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-2 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                                <Download size={20} />
                            </div>
                            <span className="text-xs font-medium text-gray-700">Statement</span>
                        </button>
                    </div>
                </CardBody>
            </Card>
        </div>

        {/* Right Column: Transaction History */}
        <div id="transaction-history" className="lg:col-span-2">
            <TransactionHistory />
        </div>
      </div>

      <TransferModal isOpen={isTransferOpen} onClose={() => setIsTransferOpen(false)} />
      <DepositModal isOpen={isDepositOpen} onClose={() => setIsDepositOpen(false)} />
      <WithdrawModal isOpen={isWithdrawOpen} onClose={() => setIsWithdrawOpen(false)} />
    </div>
  );
};
