import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ExpenseEntity } from "src/core/domain/entities/expense.entity";
import { IStorageProvider } from "src/core/domain/providers/storage.provider";
import { IExpenseRepository } from "src/core/domain/repositories/expense.repository";
import { IGlobalConfiguration } from "src/shared/configuration/global.configuration";
import { ExpenseItemDto, FindExpensesRequestDto, FindExpensesResponseDto, PaginationMetaDto } from "./find-expenses.dto";

@Injectable()
export class FindExpensesUseCase {
    private readonly _receiptUrlExpiresIn: number;

    constructor(
        private readonly _configService: ConfigService,
        private readonly _expenseRepository: IExpenseRepository,
        private readonly _storageProvider: IStorageProvider,
    ) {
        const { PRESIGNED_READ_URL_EXPIRE_TIME } =
            this._configService.getOrThrow<IGlobalConfiguration>("GLOBAL");

        this._receiptUrlExpiresIn = PRESIGNED_READ_URL_EXPIRE_TIME;
    }

    public async execute({ userId, page, limit }: FindExpensesRequestDto): Promise<FindExpensesResponseDto> {
        const skip = (page - 1) * limit;

        const { items, total } = await this._expenseRepository.findManyByUserId(userId, skip, limit);

        const data = await Promise.all(items.map((expense) => this.toItem(expense)));
        const totalPages = total === 0 ? 0 : Math.ceil(total / limit);
        const meta = new PaginationMetaDto(page, limit, total, totalPages);

        return new FindExpensesResponseDto(data, meta);
    }

    private async toItem(expense: ExpenseEntity): Promise<ExpenseItemDto> {
        const receiptUrl = expense.receipt
            ? await this._storageProvider.generatePresignedReadUrl({ objectKey: expense.receipt, expiresIn: this._receiptUrlExpiresIn })
            : null;

        return new ExpenseItemDto(
            expense.id,
            expense.description,
            expense.amount,
            expense.category,
            expense.date.toISOString(),
            expense.note,
            receiptUrl,
            expense.createdAt.toISOString(),
        );
    }
}
