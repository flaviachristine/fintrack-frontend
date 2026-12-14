export function TransactionFormModal({ onClose }: { onClose: () => void }) {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-lg p-8 w-96">
                <h2 className="text-xl font-bold mb-4">Adicionar Transação</h2>
                
                <div className="flex justify-end gap-3">
                    <button className="border border-gray-200 text-gray-700 rounded-lg p-2" onClick={onClose}>Cancelar</button>
                    <button className="bg-[#007A55] text-white p-2 rounded-lg">Salvar</button>
                </div>
                
            </div>
        </div>
    );
}