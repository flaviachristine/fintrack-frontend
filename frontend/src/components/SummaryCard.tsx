
import type { ReactNode } from 'react';
import { formatCurrency } from '../utils/format';

type SummaryCardProps = {
  label: string;              
  value: number;        
  icon: ReactNode;           
  valueClassName: string;     
  iconClassName: string;      
};

export function SummaryCard({ label, value, icon, valueClassName, iconClassName }: SummaryCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 ">


      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className={`text-2xl font-bold mt-1 ${valueClassName}`}>
            {formatCurrency(value)}
          </p>
        </div>

        <div className={`p-3 rounded-xl ${iconClassName}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}