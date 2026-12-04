import { ExpenseModel } from "../models/expense.model";
import { ExpenseEntity } from "../../domain/entities/expense.entity";

export class ExpenseMapper {
    public static toDomain(model: ExpenseModel): ExpenseEntity {
        return new ExpenseEntity({
            id: model.id,
            userId: model.userId,
            description: model.description,
            amount: model.amount,
            category: model.category,
            date: model.date,
            note: model.note,
            receipt: model.receipt,
            createdAt: model.createdAt,
        });
    }

    public static toPersistence(entity: ExpenseEntity): ExpenseModel {
        return {
            id: entity.id,
            userId: entity.userId,
            description: entity.description,
            amount: entity.amount,
            category: entity.category,
            date: entity.date,
            note: entity.note,
            receipt: entity.receipt,
            createdAt: entity.createdAt,
        };
    }
}
