import React, { useState } from 'react';
import { usePayment } from '../../context/PaymentContext';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { X, Check } from 'lucide-react';

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WithdrawModal: React.FC<WithdrawModalProps> = ({ isOpen, onClose }) => {
  const { balance, withdraw } = usePayment();
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(amount);
    
    if (isNaN(amountNum) || amountNum <= 0) {
        alert("Please enter a valid amount");
        return;
    }

    if (amountNum > balance) {
        alert("Insufficient balance");
        return;
    }

    setIsProcessing(true);
    
    // Simulate network delay
    setTimeout(() => {
        withdraw(amountNum);
        setIsProcessing(false);
        setSuccess(true);
        setTimeout(() => {
            setSuccess(false);
            setAmount('');
            onClose();
        }, 1500);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 animate-fade-in">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4 overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900">Withdraw Funds</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        {success ? (
            <div className="p-12 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Check className="text-green-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Withdrawal Successful!</h3>
                <p className="text-gray-600">Funds have been withdrawn to your bank account.</p>
            </div>
        ) : (
            <form onSubmit={handleWithdraw} className="p-6 space-y-4">
                <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Withdraw To</label>
                     <select className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 py-2 border px-3 mb-4">
                         <option>Bank Account (**** 1234)</option>
                         <option>PayPal (user@example.com)</option>
                         <option>Wire Transfer</option>
                     </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
                    <Input
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        min="0.01"
                        step="0.01"
                        required
                        fullWidth
                    />
                    <p className="text-xs text-gray-500 mt-1 text-right">
                        Available: ${balance.toLocaleString()}
                    </p>
                </div>

                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                    <Input
                        placeholder="e.g. Rent Payment"
                        fullWidth
                    />
                </div>

                <div className="pt-4 flex gap-3">
                    <Button variant="outline" type="button" onClick={onClose} className="flex-1">
                        Cancel
                    </Button>
                    <Button 
                        type="submit" 
                        className="flex-1"
                        disabled={isProcessing}
                        isLoading={isProcessing}
                    >
                        {isProcessing ? 'Processing...' : 'Withdraw Funds'}
                    </Button>
                </div>
            </form>
        )}
      </div>
    </div>
  );
};
