import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { MonthlySummary } from '../types';
import { formatCurrency } from '../utils/format';
import { formatMonthShort } from '../utils/month';

type MonthlyBarChartProps = {
  data: MonthlySummary[];
};

export function MonthlyBarChart({ data }: MonthlyBarChartProps) {
  const chartData = data.map((item) => ({
    label: formatMonthShort(item.month),
    income: item.income,
    expense: item.expense,
  }));

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold">Entradas x Saídas</h2>
      <p className="text-sm text-gray-500 mb-4">Comparativo dos 12 meses do ano</p>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid vertical={false} stroke="#F1F5F9" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />            
            <YAxis tickLine={false} axisLine={false} fontSize={12} width={60} />
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            <Legend verticalAlign="top" align="right" iconType="circle" />
            <Bar dataKey="income" name="Entradas" fill="#10B981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" name="Saídas" fill="#F87171" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}