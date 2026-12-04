import { Type } from "class-transformer";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsInt, IsOptional, Min, Max } from "class-validator";

export class FindExpensesQueryDto {
    @ApiPropertyOptional({ example: 1, minimum: 1, default: 1, description: "Page number (1-based)." })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = 1;

    @ApiPropertyOptional({ example: 10, minimum: 1, maximum: 100, default: 10, description: "Items per page." })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(100)
    limit: number = 10;
}
