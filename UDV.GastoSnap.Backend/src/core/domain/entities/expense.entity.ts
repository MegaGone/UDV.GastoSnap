import { ExpenseCategory } from "../enums/expense-category.enum";
import { ExpenseExceptionCode } from "../enums/exception.enum";
import { InvalidValueException } from "../exceptions/invalid-value.exception";

export type FieldsOfExpenseEntity = {
    readonly userId: string;
    readonly description: string;
    readonly amount: number;
    readonly category: ExpenseCategory;
    readonly date: Date;
    readonly note?: string | null;
    readonly receipt?: string | null;
    readonly id?: string | null;
    readonly createdAt?: Date;
}

const DESCRIPTION_MIN_LENGTH = 3;
const DESCRIPTION_MAX_LENGTH = 50;
const NOTE_MAX_LENGTH = 150;
const RECEIPT_REQUIRED_AMOUNT = 100;

export class ExpenseEntity {
    private _id: string | null;
    private _userId: string;
    private _description: string;
    private _amount: number;
    private _category: ExpenseCategory;
    private _date: Date;
    private _note: string | null;
    private _receipt: string | null;
    private _createdAt: Date;

    constructor(props: FieldsOfExpenseEntity) {
        const note = props.note?.trim() || null;

        this.assertValidDescription(props.description);
        this.assertValidAmount(props.amount);
        this.assertValidCategory(props.category);
        this.assertValidDate(props.date);
        this.assertValidNote(note, props.category);
        this.assertReceiptRule(props.amount, props.receipt);

        this._id = props.id ?? null;
        this._userId = props.userId;
        this._description = props.description.trim();
        this._amount = props.amount;
        this._category = props.category;
        this._date = props.date;
        this._note = note;
        this._receipt = props.receipt ?? null;
        this._createdAt = props.createdAt ?? new Date();
    }

    private assertValidDescription(description: string): void {
        const value = description?.trim() ?? "";
        if (value.length < DESCRIPTION_MIN_LENGTH || value.length > DESCRIPTION_MAX_LENGTH)
            throw new InvalidValueException(
                ExpenseExceptionCode.INVALID_DESCRIPTION,
                `Description must be between ${DESCRIPTION_MIN_LENGTH} and ${DESCRIPTION_MAX_LENGTH} characters long`,
            );
    }

    private assertValidAmount(amount: number): void {
        const hasAtMostTwoDecimals = Math.round(amount * 100) === amount * 100;
        if (!Number.isFinite(amount) || amount <= 0 || !hasAtMostTwoDecimals)
            throw new InvalidValueException(
                ExpenseExceptionCode.INVALID_AMOUNT,
                "Amount must be greater than 0 and have at most 2 decimals",
            );
    }

    private assertValidCategory(category: ExpenseCategory): void {
        if (!Object.values(ExpenseCategory).includes(category))
            throw new InvalidValueException(
                ExpenseExceptionCode.INVALID_CATEGORY,
                "Invalid expense category",
            );
    }

    private assertValidDate(date: Date): void {
        if (!(date instanceof Date) || Number.isNaN(date.getTime()) || date.getTime() > Date.now())
            throw new InvalidValueException(
                ExpenseExceptionCode.INVALID_DATE,
                "Date is invalid or in the future",
            );
    }

    private assertValidNote(note: string | null, category: ExpenseCategory): void {
        if (note && note.length > NOTE_MAX_LENGTH)
            throw new InvalidValueException(
                ExpenseExceptionCode.INVALID_NOTE,
                `Note must be at most ${NOTE_MAX_LENGTH} characters long`,
            );

        if (category === ExpenseCategory.OTHER && !note)
            throw new InvalidValueException(
                ExpenseExceptionCode.INVALID_NOTE,
                "Note is required when the category is OTHER",
            );
    }

    private assertReceiptRule(amount: number, receipt?: string | null): void {
        if (amount >= RECEIPT_REQUIRED_AMOUNT && !receipt)
            throw new InvalidValueException(
                ExpenseExceptionCode.RECEIPT_REQUIRED,
                `A receipt photo is required for amounts of ${RECEIPT_REQUIRED_AMOUNT} or more`,
            );
    }

    public get id(): string | null {
        return this._id;
    }

    public get userId(): string {
        return this._userId;
    }

    public get description(): string {
        return this._description;
    }

    public get amount(): number {
        return this._amount;
    }

    public get category(): ExpenseCategory {
        return this._category;
    }

    public get date(): Date {
        return this._date;
    }

    public get note(): string | null {
        return this._note;
    }

    public get receipt(): string | null {
        return this._receipt;
    }

    public get createdAt(): Date {
        return this._createdAt;
    }
}
