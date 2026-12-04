import { ExpenseCategory } from "src/core/domain/enums/expense-category.enum";

export class StoreExpenseRequestDto {
    userId: string;
    description: string;
    amount: number;
    category: ExpenseCategory;
    date: string;
    note?: string | null;
    receipt?: string | null;
}

export class StoreExpenseResponseDto {
    id: string;
    description: string;
    amount: number;
    category: ExpenseCategory;
    date: string;
    note: string | null;
    receipt: string | null;

    constructor(
        id: string,
        description: string,
        amount: number,
        category: ExpenseCategory,
        date: string,
        note: string | null,
        receipt: string | null,
    ) {
        this.id = id;
        this.description = description;
        this.amount = amount;
        this.category = category;
        this.date = date;
        this.note = note;
        this.receipt = receipt;
    }
}
