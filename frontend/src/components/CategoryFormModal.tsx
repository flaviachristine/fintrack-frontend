
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCategories } from '../hooks/useCategories';
import type { Category } from '../types';
import { useUpdateCategory } from '../hooks/useUpdateCategory';
import { useCreateCategory } from '../hooks/useCreateCategory';


const categorySchema = z.object({
  name: z.string().min(1, 'Informe o nome da categoria'),
  type: z.enum(['INCOME', 'EXPENSE'], { error: 'Informe o tipo da categoria' }),
  color: z.string(),
});

type CategoryForm = z.infer<typeof categorySchema>;

type CategoryFormModalProps = {
  onClose: () => void;
  category?: Category | null;
};

export function CategoryFormModal({ onClose, category }: CategoryFormModalProps) {

    const { data: categories} = useCategories();
    const createCategory = useCreateCategory();
    const updateCategory = useUpdateCategory();

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<CategoryForm>({
    resolver: zodResolver(categorySchema),
    defaultValues: category ? {
      name: category.name,
      type: category.type,
      color: category.color ?? "#10B981"
    } : {
      type: 'EXPENSE',
      color: "#10B981"
    },
  });

  const selectedType = watch('type');
  const filteredCategories = categories?.filter(category => category.type === selectedType);
  const isEditing = !!category;
      

  function onSubmit(data: CategoryForm) {
  if (category) {
    updateCategory.mutate({ id: category.id, dado: data }, { onSuccess: onClose });
  } else {
    createCategory.mutate(data, { onSuccess: onClose });
  }
}

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-3xl p-7 w-full max-w-lg">
        <h2 className="text-xl font-semibold mb-6">{isEditing ? 'Editar categoria' : 'Nova categoria'}</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#314158]">Nome</label>
            <input type="text" {...register('name')} className="border border-[#E2E8F0] rounded-xl p-4 outline-none focus-visible:ring-2 focus-visible:ring-gray-300" placeholder="Nome da categoria" />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>
        <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-[#314158]">Tipo</label>

            <div className="grid grid-cols-2 gap-1 bg-gray-100 p-1 rounded-xl">

                <button type="button" onClick={() => {setValue('type', 'INCOME'); }} className={`py-2 rounded-lg text-sm font-medium ${selectedType === 'INCOME' ? 'bg-white shadow-sm text-emerald-600' : 'text-gray-500'}`}>Entrada</button>
                <button type="button" onClick={() => {setValue('type', 'EXPENSE');}} className={`py-2 rounded-lg text-sm font-medium ${selectedType === 'EXPENSE' ? 'bg-white shadow-sm text-red-500' : 'text-gray-500'}`}>Saída</button>

            </div>
        </div>
        <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#314158]">Cor</label>
            <input type="color" {...register('color')} className="h-12 w-full rounded-xl border border-[#E2E8F0] cursor-pointer" />
        </div>
        
          <div className="flex justify-end gap-3 mt-2">
            <button type="button" onClick={onClose} className="p-4 border border-[#E2E8F0] rounded-xl text-xs font-medium cursor-pointer">Cancelar</button>
            <button type="submit" disabled={createCategory.isPending || updateCategory.isPending} className="p-4 bg-[#059669] rounded-xl text-white text-xs font-semibold cursor-pointer">Salvar</button>
          </div>

        </form>
      </div>
    </div>
  );
}
