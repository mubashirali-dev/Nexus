import React, { useState } from 'react';
import { usePayment } from '../../context/PaymentContext';
import { Card, CardBody } from '../ui/Card';
import { Button } from '../ui/Button';
import { Wallet, ArrowUpRight, ArrowDownLeft, Plus } from 'lucide-react';

interface WalletCardProps {
  onDeposit?: () => void;
  onTransfer?: () => void;
}

export const WalletCard: React.FC<WalletCardProps> = ({ onDeposit, onTransfer }) => {
  const { balance, deposit } = usePayment();

  const handleDeposit = () => {
    if (onDeposit) {
      onDeposit();
    } else {
      const amount = Number(window.prompt("Enter deposit amount:", "1000"));
      if (amount > 0) deposit(amount);
    }
  };

  const handleTransfer = () => {
    if (onTransfer) {
      onTransfer();
    } else {
      window.alert("Transfer feature is available in the Payments tab");
    }
  };

  return (
    <Card className="bg-gradient-to-r from-primary-700 to-primary-900 text-white">
      <CardBody>
        <div className="flex justify-between items-start mb-6">
          <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
            <Wallet className="text-white" size={24} />
          </div>
          <span className="text-primary-100 text-sm font-medium tracking-wider">BUSINESS WALLET</span>
        </div>
        
        <div className="mb-8">
          <p className="text-primary-200 text-sm mb-1">Total Balance</p>
          <h2 className="text-4xl font-bold text-white">
            ${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
        </div>
        
        <div className="flex gap-3">
          <Button 
            className="flex-1 bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-sm"
            leftIcon={<Plus size={16} />}
            onClick={handleDeposit}
          >
            Deposit
          </Button>
          <Button 
            className="flex-1 bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-sm"
            leftIcon={<ArrowUpRight size={16} />}
            onClick={handleTransfer}
          >
            Transfer
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};
