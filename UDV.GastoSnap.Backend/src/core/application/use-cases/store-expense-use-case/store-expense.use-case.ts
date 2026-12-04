import { randomUUID } from "crypto";
import { Injectable } from "@nestjs/common";
import { ExpenseEntity } from "src/core/domain/entities/expense.entity";
import { IExpenseRepository } from "src/core/domain/repositories/expense.repository";
import { StoreExpenseRequestDto, StoreExpenseResponseDto } from "./store-expense.dto";

@Injectable()
export class StoreExpenseUseCase {
    constructor(
        private readonly _expenseRepository: IExpenseRepository,
    ) { }

    public async execute({ userId, description, amount, category, date, note, receipt }: StoreExpenseRequestDto): Promise<StoreExpenseResponseDto> {
        const expense = new ExpenseEntity({
            id: randomUUID(),
            userId,
            description,
            amount,
            category,
            date: new Date(date),
            note,
            receipt,
        });

        await this._expenseRepository.store(expense);

        return new StoreExpenseResponseDto(
            expense.id,
            expense.description,
            expense.amount,
            expense.category,
            expense.date.toISOString(),
            expense.note,
            expense.receipt,
        );
    }
}
