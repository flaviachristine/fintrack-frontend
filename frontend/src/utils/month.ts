export function getCurrentMonth():string{
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');

    return `${year}-${month}`
}

export function addMonths(month: string, amount: number): string{
    const [year, m] = month.split('-').map(Number);

    const date = new Date(year, m -1 + amount, 1)

    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

export function formatMonthLabel(month: string): string{
    const months = [
        'Janeiro',
        'Fevereiro',
        'Março',
        'Abril',
        'Maio',
        'Junho',
        'Julho',
        'Agosto',
        'Setembro',
        'Outubro',
        'Novembro',
        'Dezembro',
    ];

    const [year, m] = month.split('-').map(Number);

    return `${months[m - 1]} ${year}`


}

export function getToday(): string{
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0'); 

    return `${year}-${month}-${day}`
}