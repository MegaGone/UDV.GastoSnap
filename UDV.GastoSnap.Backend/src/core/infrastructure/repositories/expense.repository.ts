import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";
import { ExpenseModel } from "../models/expense.model";
import { InjectRepository } from "@nestjs/typeorm";
import { ExpenseSchema } from "../schemas/expense.schema";
import { ExpenseMapper } from "../mappers/expense.mapper";
import { ExpenseEntity } from "../../domain/entities/expense.entity";
import { IExpenseRepository, PaginatedExpenses } from "../../domain/repositories/expense.repository";

@Injectable()
export class ExpenseRepository implements IExpenseRepository {
    constructor(
        @InjectRepository(ExpenseSchema)
        private readonly _repository: Repository<ExpenseModel>,
    ) { }

    public async store(expense: ExpenseEntity): Promise<void> {
        await this._repository.save(ExpenseMapper.toPersistence(expense));
    }

    public async findById(id: string): Promise<ExpenseEntity | null> {
        const model = await this._repository.findOne({ where: { id } });
        return model ? ExpenseMapper.toDomain(model) : null;
    }

    public async delete(id: string): Promise<void> {
        await this._repository.delete({ id });
    }

    public async findManyByUserId(userId: string, skip: number, take: number): Promise<PaginatedExpenses> {
        const [models, total] = await this._repository.findAndCount({
            where: { userId },
            order: { date: "DESC" },
            skip,
            take,
        });

        return {
            items: models.map(ExpenseMapper.toDomain),
            total,
        };
    }
}
