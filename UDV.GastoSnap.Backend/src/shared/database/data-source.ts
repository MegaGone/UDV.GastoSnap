import { DataSource } from "typeorm";
import { UserSchema } from "../../core/infrastructure/schemas/user.schema";
import { ExpenseSchema } from "../../core/infrastructure/schemas/expense.schema";

/**
 * Standalone DataSource used only by the TypeORM CLI (migration generate/run/revert).
 * The running app configures TypeORM through NestJS (database.configuration.ts).
 */
export default new DataSource({
    type: "better-sqlite3",
    database: process.env.SQL_DATABASE || "gastosnap.sqlite",
    entities: [UserSchema, ExpenseSchema],
    migrations: ["src/shared/database/migrations/*.ts"],
    synchronize: false,
});
