import { Injectable } from "@nestjs/common";
import { ExpenseEntity } from "src/core/domain/entities/expense.entity";
import { IExpenseRepository } from "src/core/domain/repositories/expense.repository";
import { ExpenseItemDto, FindExpensesRequestDto, FindExpensesResponseDto, PaginationMetaDto } from "./find-expenses.dto";

@Injectable()
export class FindExpensesUseCase {
    constructor(
        private readonly _expenseRepository: IExpenseRepository,
    ) { }

    public async execute({ userId, page, limit }: FindExpensesRequestDto): Promise<FindExpensesResponseDto> {
        const skip = (page - 1) * limit;

        const { items, total } = await this._expenseRepository.findManyByUserId(userId, skip, limit);

        const data = items.map((expense) => this.toItem(expense));
        const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
        const meta = new PaginationMetaDto(page, limit, total, totalPages);

        return new FindExpensesResponseDto(data, meta);
    }

    private toItem(expense: ExpenseEntity): ExpenseItemDto {
        return new ExpenseItemDto(
            expense.id,
            expense.description,
            expense.amount,
            expense.category,
            expense.date.toISOString(),
            expense.note,
            expense.receipt,
            expense.createdAt.toISOString(),
        );
    }
}
