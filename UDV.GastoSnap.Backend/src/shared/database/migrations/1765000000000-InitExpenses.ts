import { MigrationInterface, QueryRunner, Table, TableIndex } from "typeorm";

export class InitExpenses1765000000000 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: "expenses",
                columns: [
                    { name: "id", type: "varchar", isPrimary: true },
                    { name: "userId", type: "varchar" },
                    { name: "description", type: "varchar" },
                    { name: "amount", type: "float" },
                    { name: "category", type: "varchar" },
                    { name: "date", type: "datetime" },
                    { name: "note", type: "varchar", isNullable: true },
                    { name: "receipt", type: "varchar", isNullable: true },
                    { name: "createdAt", type: "datetime" },
                ],
            }),
            true,
        );

        await queryRunner.createIndex(
            "expenses",
            new TableIndex({ name: "IDX_expenses_userId", columnNames: ["userId"] }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("expenses");
    }
}
