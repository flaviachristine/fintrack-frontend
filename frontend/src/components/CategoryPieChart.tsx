import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import type { CategorySummary } from '../types';
import { formatCurrency } from '../utils/format';

type CategoryPieChartProps = {
  data: CategorySummary[];
};

export function CategoryPieChart({ data }: CategoryPieChartProps) {

  const total = data.reduce((soma, item) => soma + item.total, 0)

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold">Gastos por categoria</h2>
      <p className="text-sm text-gray-500 mb-4">Distribuição das saídas no mês</p>

    {data.length === 0 && (
        <div className="flex items-center justify-center py-16 text-sm text-gray-500">
          Nenhum gasto neste mês
        </div>
      )}
      {data.length > 0 && (
        <>
          <div className="relative h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="total"
                  nameKey="categoryName"
                  innerRadius="65%"
                  outerRadius="90%"
                  paddingAngle={2}
                >
                  {data.map((item) => (
                    <Cell key={item.categoryName} fill={item.color ?? '#9CA3AF'} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xs text-gray-500">Total</span>
              <span className="font-bold">{formatCurrency(total)}</span>
            </div>
          </div>

          <div>
            {data.map((item) => (
              <div key={item.categoryName} className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color ?? '#9CA3AF' }} />
                  <span className="text-sm">{item.categoryName}</span>
                </div>
                <span className="text-sm font-semibold">{Math.round((item.total / total) * 100)}%</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}