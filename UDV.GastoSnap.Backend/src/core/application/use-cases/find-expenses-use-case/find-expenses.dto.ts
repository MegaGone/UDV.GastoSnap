import { ExpenseCategory } from "src/core/domain/enums/expense-category.enum";

export class FindExpensesRequestDto {
    userId: string;
    page: number;
    limit: number;
}

export class ExpenseItemDto {
    id: string;
    description: string;
    amount: number;
    category: ExpenseCategory;
    date: string;
    note: string | null;
    receiptUrl: string | null;
    createdAt: string;

    constructor(
        id: string,
        description: string,
        amount: number,
        category: ExpenseCategory,
        date: string,
        note: string | null,
        receiptUrl: string | null,
        createdAt: string,
    ) {
        this.id = id;
        this.description = description;
        this.amount = amount;
        this.category = category;
        this.date = date;
        this.note = note;
        this.receiptUrl = receiptUrl;
        this.createdAt = createdAt;
    }
}

export class PaginationMetaDto {
    page: number;
    limit: number;
    total: number;
    totalPages: number;

    constructor(page: number, limit: number, total: number, totalPages: number) {
        this.page = page;
        this.limit = limit;
        this.total = total;
        this.totalPages = totalPages;
    }
}

export class FindExpensesResponseDto {
    data: ExpenseItemDto[];
    meta: PaginationMetaDto;

    constructor(data: ExpenseItemDto[], meta: PaginationMetaDto) {
        this.data = data;
        this.meta = meta;
    }
}
