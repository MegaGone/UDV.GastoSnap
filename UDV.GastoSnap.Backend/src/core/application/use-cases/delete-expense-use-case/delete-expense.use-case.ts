import { Injectable } from "@nestjs/common";
import { ExpenseExceptionCode } from "src/core/domain/enums/exception.enum";
import { IExpenseRepository } from "src/core/domain/repositories/expense.repository";
import { ExpenseNotFoundException } from "src/core/domain/exceptions/expense-not-found.exception";
import { DeleteExpenseRequestDto } from "./delete-expense.dto";

@Injectable()
export class DeleteExpenseUseCase {
    constructor(
        private readonly _expenseRepository: IExpenseRepository,
    ) { }

    public async execute({ userId, expenseId }: DeleteExpenseRequestDto): Promise<void> {
        const expense = await this._expenseRepository.findById(expenseId);

        // Treat "not found" and "not owned" identically so existence is not leaked.
        if (!expense || expense.userId !== userId)
            throw new ExpenseNotFoundException(ExpenseExceptionCode.EXPENSE_NOT_FOUND, "Expense not found");

        await this._expenseRepository.delete(expenseId);
    }
}
