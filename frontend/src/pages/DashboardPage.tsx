import { useState } from 'react';
import { useSummary } from "../hooks/useSummary";
import { AlertTriangle, ArrowDown, ArrowUp, InboxIcon, LoaderIcon, Wallet } from "lucide-react";
import { getCurrentMonth, getYear } from "../utils/month";
import { MonthPicker } from '../components/MonthPicker';
import { SummaryCard } from '../components/SummaryCard';
import { CategoryPieChart } from '../components/CategoryPieChart';
import { MonthlyBarChart } from '../components/MonthlyBarChart';
import {useMonthlySummary} from '../hooks/useMonthlySummary';
import {useCategorySummary} from '../hooks/useCategorySummary';



export function DashboardPage() {
    const [month, setMonth] = useState(getCurrentMonth());
    const {data: summary, isLoading, isError } = useSummary(month);
    const { data: monthlySummary } = useMonthlySummary(getYear(month));
    const { data: categorySummary } = useCategorySummary(month);                 


    return (
        <div className="w-full">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className='text-3xl font-bold'>Dashboard</h1>
                    <span className='text-lg text-gray-600'>Resumo das suas finanças</span>
                </div> 
                <div>
                    <MonthPicker value={month} onChange={setMonth} />
                </div>
            </header>
            <div>
            {isLoading && (
                <div className="flex items-center justify-center gap-2 py-12 text-gray-500">
                    <LoaderIcon className="animate-spin" />
                    <p>Carregando...</p>
                </div>
            )}
            {isError && (
                <div className="flex items-center justify-center gap-2 py-12 text-red-500">
                    <AlertTriangle />
                    <p>Ocorreu um erro inesperado</p>
                </div>
            )}
          </div>
          <div className='grid grid-cols-4 gap-3 mt-6'>

          <SummaryCard
                label="Saldo"
                value={summary?.balance ?? 0}
                icon={<Wallet size={18} />}
                valueClassName="text-blue-600"
                iconClassName="bg-blue-50 text-blue-600"
            />
          <SummaryCard
                label="Entradas"
                value={summary?.totalIncome ?? 0}
                icon={<ArrowUp size={18} />}
                valueClassName="text-emerald-600"
                iconClassName="bg-emerald-50 text-emerald-600"
            />
            <SummaryCard
                label="Saídas"
                value={summary?.totalExpense ?? 0}
                icon={<ArrowDown size={18} />}
                valueClassName="text-rose-600"
                iconClassName="bg-rose-50 text-rose-600"
            />
          </div>
            <div className='grid grid-cols-5 gap-6 mt-6'>
                <div className='col-span-2'>
                    <CategoryPieChart data={categorySummary ?? []} />
                </div>
                <div className="col-span-3">
                <MonthlyBarChart data={monthlySummary ?? []} />
            </div>
            </div>
            
        </div>
    )
}
         