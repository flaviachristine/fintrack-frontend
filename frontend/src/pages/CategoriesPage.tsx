import { useCategories } from "../hooks/useCategories";
import { useState } from 'react';
import { MonthPicker } from '../components/MonthPicker';
import { TypeBadge } from '../components/TypeBadge';
import { TransactionFormModal } from '../components/TransactionFormModal';
import { getCurrentMonth } from '../utils/month';
import { useTransactions } from '../hooks/useTransactions';
import { AlertTriangle, InboxIcon, LoaderIcon, PencilIcon, PlusIcon, TagIcon, TrashIcon} from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/format';
import { useDeleteTransaction } from '../hooks/useDeleteTransactions';
import type { Transaction } from '../types';

export function CategoriesPage() {
  const { data, isLoading, isError } = useCategories();

  if (isLoading) {
    return <span className="items-center align-middle"><p>Carregando...</p><LoaderIcon/></span>
  }

  return (
    <div className="w-full">
       <header className="flex justify-between items-center">
          <div>
            <h1 className='text-3xl font-bold'>Categorias</h1>
            <span className='text-lg text-gray-600'>Gerencie suas categorias de transações</span>
          </div> 
        <div className='flex justify-end'>
            <button className='cursor-pointer bg-[#059669] p-4 rounded-lg flex flex-row gap-2 text-white font-semibold mt-4' onClick={() => {setIsModalOpen(true); setEditingTransaction(null)}}>
                <PlusIcon/>
                <span>Adicionar categoria</span>
            </button>
        </div>
        </header>
        
        <div className='bg-white rounded-2xl shadow-sm overflow-hidden mt-6'>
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
            {!isLoading && data?.length === 0 &&(
                <div className="flex items-center justify-center gap-2 py-12 text-gray-500">
                    <InboxIcon/>
                    <p>Nenhuma transação encontrada</p>
                </div>
            )}
          </div>
          <div className="grid grid-cols-3 gap-4 justify-between items-center">
            {data?.map((category) => (
              <div key={category.id} className="bg-white rounded-lg shadow-sm p-6 flex items-center gap-4">
                <div style={{ backgroundColor: `${category.color ?? '#9CA3AF'}20` }} className="p-3 rounded-xl"><TagIcon color={category.color ?? '#9CA3AF'} /></div>
                <div className="flex flex-col gap-2 items-start">
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                  <p className="text-gray-600"><TypeBadge type={category.type} /></p>
                </div>
                <div className="flex gap-2 ml-auto">
                  <button className="cursor-pointer" onClick={() => {}}>
                    <PencilIcon color="#E2E8F0" />
                  </button>
                  <button className="cursor-pointer" onClick={() => {}}>
                    <TrashIcon color="#E2E8F0" />
                  </button>
                </div>
              </div>
            ))}
            </div>
    </div>
  );
}