export type TransactionType = 'INCOME' | 'EXPENSE';

export type Category = {
    id: number;
    name: string;
    type: TransactionType;
    color: string | null;
}
export type CategoryRequest = {
    name: string;
    type: TransactionType;
    color: string | null;
}

export type Transaction = {
    id: number;
    description: string;
    amount: number;
    type: TransactionType;
    date: string;
    categoryId: number;
    categoryName: string;
}
export type TransactionRequest = {
    description: string;
    amount: number;
    type: TransactionType;
    date: string;
    categoryId: number;
}

export type Summary ={
    totalIncome: number;
    totalExpense: number;
    balance: number;
}

export type CategorySummary ={
    categoryName: string;
    color: string;
    total: number;
}

export type MonthlySummary ={
    month: string;
    income: number;
    expense: number;
}

export type AuthResponse ={
    name: string;
    email: string;
    token: string;
}

export type AuthUser = {
  name: string;
  email: string;
};