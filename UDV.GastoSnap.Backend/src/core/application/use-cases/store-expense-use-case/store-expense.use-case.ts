import { randomUUID } from "crypto";
import { Injectable } from "@nestjs/common";
import { ExpenseEntity } from "src/core/domain/entities/expense.entity";
import { MediaExceptionCode } from "src/core/domain/enums/exception.enum";
import { IStorageProvider } from "src/core/domain/providers/storage.provider";
import { IExpenseRepository } from "src/core/domain/repositories/expense.repository";
import { StoreExpenseRequestDto, StoreExpenseResponseDto } from "./store-expense.dto";
import { MediaTypeUploadException } from "src/core/domain/exceptions/media-type-upload.exception";
import { MediaTypeNotAllowedException } from "src/core/domain/exceptions/media-type-not-allowed.exception";

@Injectable()
export class StoreExpenseUseCase {
    constructor(
        private readonly _expenseRepository: IExpenseRepository,
        private readonly _storageProvider: IStorageProvider,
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

        // Field and business-rule validation happens in the entity. Here we only need
        // to confirm that a provided receipt key belongs to the user and was uploaded.
        if (expense.receipt)
            await this.assertReceiptUploaded(expense.userId, expense.receipt);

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

    private async assertReceiptUploaded(userId: string, receipt: string): Promise<void> {
        if (!receipt.startsWith(`${userId}/`))
            throw new MediaTypeNotAllowedException(MediaExceptionCode.INVALID_MEDIA_TYPE, "Receipt object key does not belong to the user");

        const wasUploaded = await this._storageProvider.objectExists(receipt);

        if (!wasUploaded)
            throw new MediaTypeUploadException(MediaExceptionCode.ERROR_UPLOADING_MEDIA, "Receipt upload not found");
    }
}
