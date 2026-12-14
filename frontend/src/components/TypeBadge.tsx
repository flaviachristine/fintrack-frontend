type TypeBadgeProps ={
    type: 'INCOME' | 'EXPENSE'
}

export function TypeBadge({ type }: TypeBadgeProps) {
    const badgeColor = type === 'INCOME' ? 'bg-[#ECFDF5] text-[#007A55]' : 'bg-[#FEF2F2] text-[#E7000B]';
    const badgeText = type === 'INCOME' ? 'Entrada' : 'Saída';  

    return (
        <span className={`px-3 py-2 rounded-full text-xs font-semibold ${badgeColor}`}>
            {badgeText} 
        </span>
    );
}
