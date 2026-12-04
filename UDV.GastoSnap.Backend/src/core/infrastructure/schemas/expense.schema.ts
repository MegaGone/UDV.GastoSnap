import { EntitySchema } from "typeorm";
import { ExpenseModel } from "../models/expense.model";

export const ExpenseSchema = new EntitySchema<ExpenseModel>({
    name: "Expense",
    tableName: "expenses",
    columns: {
        id: { type: String, primary: true },
        userId: { type: String },
        description: { type: String },
        amount: { type: "float" },
        category: { type: String },
        date: { type: "datetime" },
        note: { type: String, nullable: true },
        receipt: { type: String, nullable: true },
        createdAt: { type: "datetime" },
    },
    indices: [
        { name: "IDX_expenses_userId", columns: ["userId"] },
    ],
});
