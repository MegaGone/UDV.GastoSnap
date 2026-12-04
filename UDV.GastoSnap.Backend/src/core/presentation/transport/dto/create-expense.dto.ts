import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsString, IsNotEmpty, MinLength, MaxLength, IsNumber, IsPositive, IsEnum, IsDateString, IsOptional } from "class-validator";
import { ExpenseCategory } from "src/core/domain/enums/expense-category.enum";

export class CreateExpenseDto {
    @ApiProperty({ example: "Lunch at the office", description: "Expense description (3-50 characters)." })
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(50)
    description: string;

    @ApiProperty({ example: 125.50, description: "Amount in GTQ. Must be greater than 0 with at most 2 decimals." })
    @IsNumber({ maxDecimalPlaces: 2 })
    @IsPositive()
    amount: number;

    @ApiProperty({ enum: ExpenseCategory, example: ExpenseCategory.FOOD, description: "Expense category." })
    @IsEnum(ExpenseCategory)
    category: ExpenseCategory;

    @ApiProperty({ example: "2026-12-01T00:00:00.000Z", description: "Expense date (ISO 8601). Cannot be in the future." })
    @IsDateString()
    date: string;

    @ApiPropertyOptional({ example: "Team lunch", description: "Optional note (max 150 characters). Required when category is OTHER." })
    @IsOptional()
    @IsString()
    @MaxLength(150)
    note?: string;

    @ApiPropertyOptional({ example: "user-id/uuid.jpg", description: "Receipt storage object key. Required when amount >= 100." })
    @IsOptional()
    @IsString()
    receipt?: string;
}
