
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCategories } from '../hooks/useCategories';
import { useCreateTransaction } from '../hooks/useCreateTransaction';
import { getToday } from '../utils/month';
import type { Transaction } from '../types';
import { useUpdateTransaction } from '../hooks/useUpdateTransaction';


const transactionSchema = z.object({
  description: z.string().min(1, 'Informe a descrição'),
  amount: z.number({ error: 'Informe o valor' }).positive('O valor deve ser positivo'), 
  type: z.enum(['INCOME', 'EXPENSE'], { error: 'Informe o tipo' }),
  date: z.string().min(1, 'Informe a data'), 
  categoryId: z.number({ error: 'Informe a categoria' })   
});

type TransactionForm = z.infer<typeof transactionSchema>;

type TransactionFormModalProps = {
  onClose: () => void;
  transaction?: Transaction | null;
};

export function TransactionFormModal({ onClose, transaction }: TransactionFormModalProps) {

    const { data: categories} = useCategories();
    const createTransaction = useCreateTransaction();
    const updateTransaction = useUpdateTransaction();

  const { register, handleSubmit, watch, setValue, resetField, formState: { errors } } = useForm<TransactionForm>({
    resolver: zodResolver(transactionSchema),
    defaultValues: transaction ? {
      description: transaction.description,
      amount: transaction.amount,
      type: transaction.type,
      date: transaction.date,
      categoryId: transaction.categoryId
    } : {
      type: 'EXPENSE',
      date: getToday(), 
    },
  });

  const selectedType = watch('type');
  const filteredCategories = categories?.filter(category => category.type === selectedType);
  const isEditing = !!transaction;

  function onSubmit(data: TransactionForm) {
  if (transaction) {
    updateTransaction.mutate({ id: transaction.id, dado: data }, { onSuccess: onClose });
  } else {
    createTransaction.mutate(data, { onSuccess: onClose });
  }
}

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-3xl p-7 w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-6">{isEditing ? 'Editar transação' : 'Nova transação'}</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#314158]">Descrição</label>
            <input type="text" {...register('description')} className="border border-[#E2E8F0] rounded-xl p-4 outline-none focus-visible:ring-2 focus-visible:ring-gray-300" placeholder="Descrição da transação" />
            {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#314158]">Valor</label>
            <input type="number" step="0.01" {...register('amount', { valueAsNumber: true })} className="border border-[#E2E8F0] rounded-xl p-3 outline-none focus-visible:ring-2 focus-visible:ring-gray-300" placeholder='0,00' />
            {errors.amount && <p className="text-red-500 text-sm">{errors.amount.message}</p>}
          </div>
        <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-[#314158]">Tipo</label>

            <div className="grid grid-cols-2 gap-1 bg-gray-100 p-1 rounded-xl">

                <button type="button" onClick={() => {setValue('type', 'INCOME'); resetField('categoryId');}} className={`py-2 rounded-lg text-sm font-medium ${selectedType === 'INCOME' ? 'bg-white shadow-sm text-emerald-600' : 'text-gray-500'}`}>Entrada</button>
                <button type="button" onClick={() => {setValue('type', 'EXPENSE'); resetField('categoryId');}} className={`py-2 rounded-lg text-sm font-medium ${selectedType === 'EXPENSE' ? 'bg-white shadow-sm text-red-500' : 'text-gray-500'}`}>Saída</button>

            </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#314158]">Data</label>
            <input type="date" {...register('date')}  className="border border-[#E2E8F0] rounded-xl p-3 outline-none focus-visible:ring-2 focus-visible:ring-gray-300 text-gray-500"/>
            {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#314158]">Categoria</label>
            <select {...register('categoryId', { valueAsNumber: true })}  className="border border-[#E2E8F0] rounded-xl p-3 outline-none focus-visible:ring-2 focus-visible:ring-gray-300 text-gray-500" >
              <option value="">Selecione...</option>
                {filteredCategories?.map((category) =>(
                    <option key={category.id} value={category.id}>
                        {category.name}
                    </option>
                ))}
            </select>
            {errors.categoryId && <p className="text-red-500 text-sm">{errors.categoryId.message}</p>}
          </div>
        </div>
          

          <div className="flex justify-end gap-3 mt-2">
            <button type="button" onClick={onClose} className="p-4 border border-[#E2E8F0] rounded-xl text-xs font-medium cursor-pointer">Cancelar</button>
            <button type="submit" disabled={createTransaction.isPending || updateTransaction.isPending} className="p-4 bg-[#059669] rounded-xl text-white text-xs font-semibold cursor-pointer">Salvar</button>
          </div>

        </form>
      </div>
    </div>
  );
}