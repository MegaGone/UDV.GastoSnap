import { ExpenseCategory } from "../../domain/enums/expense-category.enum";

export interface ExpenseModel {
    id: string;
    userId: string;
    description: string;
    amount: number;
    category: ExpenseCategory;
    date: Date;
    note: string | null;
    receipt: string | null;
    createdAt: Date;
}
