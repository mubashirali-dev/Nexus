import React from 'react';
import { Check, X } from 'lucide-react';

interface PasswordStrengthMeterProps {
  password: string;
}

export const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({ password }) => {
  const calculateStrength = (pwd: string) => {
    let strength = 0;
    if (pwd.length > 7) strength += 1;
    if (pwd.match(/[a-z]+/)) strength += 1;
    if (pwd.match(/[A-Z]+/)) strength += 1;
    if (pwd.match(/[0-9]+/)) strength += 1;
    if (pwd.match(/[$@#&!]+/)) strength += 1;
    return strength;
  };

  const strength = calculateStrength(password);

  const getStrengthColor = (s: number) => {
    if (s < 2) return 'bg-red-500';
    if (s < 4) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStrengthLabel = (s: number) => {
    if (s < 2) return 'Weak';
    if (s < 4) return 'Medium';
    return 'Strong';
  };

  const requirements = [
    { label: 'At least 8 characters', met: password.length > 7 },
    { label: 'Contains lowercase letter', met: /[a-z]/.test(password) },
    { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
    { label: 'Contains number', met: /[0-9]/.test(password) },
    { label: 'Contains special character ($@#&!)', met: /[$@#&!]/.test(password) },
  ];

  if (!password) return null;

  return (
    <div className="mt-2 space-y-2">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-500">Password Strength:</span>
        <span className={`text-xs font-medium ${
          strength < 2 ? 'text-red-600' : strength < 4 ? 'text-yellow-600' : 'text-green-600'
        }`}>
          {getStrengthLabel(strength)}
        </span>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
        <div 
          className={`h-full transition-all duration-300 ${getStrengthColor(strength)}`} 
          style={{ width: `${(strength / 5) * 100}%` }}
        />
      </div>

      <div className="mt-2 grid grid-cols-1 gap-1">
        {requirements.map((req, index) => (
          <div key={index} className="flex items-center text-xs">
            {req.met ? (
              <Check size={12} className="text-green-500 mr-1.5" />
            ) : (
              <X size={12} className="text-gray-300 mr-1.5" />
            )}
            <span className={req.met ? 'text-gray-700' : 'text-gray-400'}>
              {req.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
