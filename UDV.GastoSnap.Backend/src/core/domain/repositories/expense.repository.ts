import { ExpenseEntity } from "../entities/expense.entity";

export interface PaginatedExpenses {
    items: ExpenseEntity[];
    total: number;
}

export abstract class IExpenseRepository {
    public abstract store(expense: ExpenseEntity): Promise<void>;
    public abstract findById(id: string): Promise<ExpenseEntity | null>;
    public abstract findManyByUserId(userId: string, skip: number, take: number): Promise<PaginatedExpenses>;
    public abstract delete(id: string): Promise<void>;
}
