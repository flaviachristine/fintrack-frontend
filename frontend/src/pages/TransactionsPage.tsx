import { useState } from 'react';
import { MonthPicker } from '../components/MonthPicker';
import { TypeBadge } from '../components/TypeBadge';
import { TransactionFormModal } from '../components/TransactionFormModal';
import { getCurrentMonth } from '../utils/month';
import { useTransactions } from '../hooks/useTransactions';
import { useCategories } from '../hooks/useCategories';
import { AlertTriangle, InboxIcon, LoaderIcon, PencilIcon, PlusIcon, TrashIcon} from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/format';
import { useDeleteTransaction } from '../hooks/useDeleteTransactions';
import type { Transaction } from '../types';

export function TransactionsPage() {

  const [month, setMonth] = useState(getCurrentMonth());
  const { data, isLoading, isError } = useTransactions(month);
  const { data: categories} = useCategories();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const deleteTransaction = useDeleteTransaction();
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  function handleDelete(id: number) {
    window.confirm('Tem certeza que deseja excluir esta transação?') &&
    
    deleteTransaction.mutate({ id });
    
  }

    function handleEdit(transaction: Transaction) {
      setEditingTransaction(transaction);
      setIsModalOpen(true);
    }

  return (
    <div className='w-full'>
        <header className="flex justify-between items-center">
            <div>
                <h1 className='text-3xl font-bold'>Transações</h1>
                <span className='text-lg text-gray-600'>Acompanhe todas as entradas e saídas</span>
            </div>
            <div>
                <MonthPicker value={month} onChange={setMonth} />
            </div>
        </header>
        <div className='flex justify-end'>
            <button className='cursor-pointer bg-[#059669] p-4 rounded-lg flex flex-row gap-2 text-white font-semibold mt-4' onClick={() => {setIsModalOpen(true); setEditingTransaction(null)}}>
                <PlusIcon/>
                <span>Adicionar transação</span>
            </button>
        </div>
        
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
            
            {data && data.length > 0 &&(
                <table className='w-full'>
                    <thead>
                        <tr>
                            <th className='text-left text-xs uppercase text-gray-400 font-medium px-4.5 py-5'>Data</th>
                            <th className='text-left text-xs uppercase text-gray-400 font-medium px-4.5 py-5'>Descrição</th>
                            <th className='text-left text-xs uppercase text-gray-400 font-medium px-4.5 py-5'>Categoria</th>
                            <th className='text-left text-xs uppercase text-gray-400 font-medium px-4.5 py-5'>Tipo</th>
                            <th className='text-left text-xs uppercase text-gray-400 font-medium px-4.5 py-5'>Valor</th>
                            <th className='text-left text-xs uppercase text-gray-400 font-medium px-4.5 py-5'>Ações</th>
                        </tr>
                    </thead>
                    <tbody>{data?.map((transaction) => {
                        const isIncome = transaction.type === 'INCOME';
                        const color = categories?.find((category) => category.id === transaction.categoryId)?.color;
                        return (
                            <tr key={transaction.id} className='border-t border-gray-100 '>
                                <td className='border-t border-gray-100 px-4.5 py-5'>{formatDate(transaction.date)}</td>
                                <td className='border-t border-gray-100 px-4.5 py-5'>{transaction.description}</td>
                                <td className='border-t border-gray-100 px-4.5 py-5'><span className="flex items-center gap-2"><span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: color || undefined }}></span> {transaction.categoryName}</span></td>
                                <td className='border-t border-gray-100 px-4.5 py-5'><TypeBadge type={transaction.type} /></td>
                                <td className={`border-t border-gray-100 px-4.5 py-5 font-semibold text-left ${isIncome ? 'text-[#007A55]' : 'text-[#E7000B]'}`}>{formatCurrency(transaction.amount)}</td>
                                <td className='border-t border-gray-100 px-4.5 py-5 font-semibold text-left'>
                                    <button className='mr-4 cursor-pointer' onClick={() => handleEdit(transaction)}>
                                        <PencilIcon color="#E2E8F0" />
                                    </button>
                                    <button className='cursor-pointer' onClick={() => handleDelete(transaction.id)}>
                                        <TrashIcon color="#E2E8F0" />
                                    </button>
                                </td>
                            </tr>
                        );
                    })}</tbody>
                </table>
            )}
        </div>

            {isModalOpen && (
                <TransactionFormModal transaction={editingTransaction} onClose={() => {setIsModalOpen(false); setEditingTransaction(null);}} />  
            )}
    </div>
    
  );
}