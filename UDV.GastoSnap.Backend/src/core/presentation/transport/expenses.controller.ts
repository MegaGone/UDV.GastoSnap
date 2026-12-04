import { JwtAuthGuard } from "../guards/jwt-auth.guard";
import { CreateExpenseDto } from "./dto/create-expense.dto";
import { UploadReceiptDto } from "./dto/upload-receipt.dto";
import { FindExpensesQueryDto } from "./dto/find-expenses.query";
import { CurrentUser } from "../decorators/current-user.decorator";
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Query, UseGuards } from "@nestjs/common";
import { StoreExpenseUseCase, FindExpensesUseCase, DeleteExpenseUseCase, UploadMediaUseCase } from "../../application/use-cases";
import { StoreExpenseResponseDto } from "../../application/use-cases/store-expense-use-case/store-expense.dto";
import { FindExpensesResponseDto } from "../../application/use-cases/find-expenses-use-case/find-expenses.dto";
import { UploadMediaResponseDto } from "../../application/use-cases/upload-media/upload-media.dto";
import { ApiTags, ApiOperation, ApiOkResponse, ApiCreatedResponse, ApiNoContentResponse, ApiNotFoundResponse, ApiBearerAuth, ApiBadRequestResponse, ApiUnprocessableEntityResponse, ApiUnauthorizedResponse } from "@nestjs/swagger";

@ApiTags("Expenses")
@Controller("expenses")
export class ExpensesController {
    constructor(
        private readonly _storeExpenseUseCase: StoreExpenseUseCase,
        private readonly _findExpensesUseCase: FindExpensesUseCase,
        private readonly _deleteExpenseUseCase: DeleteExpenseUseCase,
        private readonly _uploadMediaUseCase: UploadMediaUseCase,
    ) { }

    @Post("receipt-upload-url")
    @HttpCode(HttpStatus.CREATED)
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: "Get a presigned URL to upload a receipt photo directly to storage" })
    @ApiCreatedResponse({ description: "Presigned upload URL generated. The client must PUT the file, then send the returned objectKey as 'receipt' when creating the expense." })
    @ApiBadRequestResponse({ description: "Validation failed (missing file name or content type)." })
    @ApiUnprocessableEntityResponse({ description: "Media type not allowed." })
    @ApiUnauthorizedResponse({ description: "Missing, invalid, or expired access token." })
    public requestReceiptUploadUrl(
        @CurrentUser() userId: string,
        @Body() { fileName, contentType }: UploadReceiptDto,
    ): Promise<UploadMediaResponseDto> {
        return this._uploadMediaUseCase.execute({ userId, fileName, contentType });
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: "Create an expense for the authenticated user" })
    @ApiCreatedResponse({ description: "Expense created successfully." })
    @ApiBadRequestResponse({ description: "Validation failed (malformed body fields)." })
    @ApiUnprocessableEntityResponse({ description: "Business rule violated (future date, note required for OTHER, receipt required for amounts >= 100, etc.)." })
    @ApiUnauthorizedResponse({ description: "Missing, invalid, or expired access token." })
    public create(
        @CurrentUser() userId: string,
        @Body() { description, amount, category, date, note, receipt }: CreateExpenseDto,
    ): Promise<StoreExpenseResponseDto> {
        return this._storeExpenseUseCase.execute({ userId, description, amount, category, date, note, receipt });
    }

    @Get()
    @HttpCode(HttpStatus.OK)
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: "List the authenticated user's expenses (paginated)" })
    @ApiOkResponse({ description: "Paginated list of the user's expenses with pagination metadata." })
    @ApiBadRequestResponse({ description: "Invalid pagination query params." })
    @ApiUnauthorizedResponse({ description: "Missing, invalid, or expired access token." })
    public find(
        @CurrentUser() userId: string,
        @Query() { page, limit }: FindExpensesQueryDto,
    ): Promise<FindExpensesResponseDto> {
        return this._findExpensesUseCase.execute({ userId, page, limit });
    }

    @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: "Delete an expense owned by the authenticated user" })
    @ApiNoContentResponse({ description: "Expense deleted successfully." })
    @ApiUnauthorizedResponse({ description: "Missing, invalid, or expired access token." })
    @ApiNotFoundResponse({ description: "Expense not found or does not belong to the user." })
    public remove(
        @CurrentUser() userId: string,
        @Param("id") expenseId: string,
    ): Promise<void> {
        return this._deleteExpenseUseCase.execute({ userId, expenseId });
    }
}
