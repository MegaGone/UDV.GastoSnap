export enum ExpenseCategory {
  FOOD = 'FOOD',
  TRANSPORT = 'TRANSPORT',
  SERVICES = 'SERVICES',
  ENTERTAINMENT = 'ENTERTAINMENT',
  OTHER = 'OTHER',
}

export const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  [ExpenseCategory.FOOD]: 'Alimentación',
  [ExpenseCategory.TRANSPORT]: 'Transporte',
  [ExpenseCategory.SERVICES]: 'Servicios',
  [ExpenseCategory.ENTERTAINMENT]: 'Entretenimiento',
  [ExpenseCategory.OTHER]: 'Otros',
};

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  note: string | null;
  receiptUrl: string | null;
  createdAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedExpenses {
  data: Expense[];
  meta: PaginationMeta;
}

export interface CreateExpensePayload {
  description: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  note?: string | null;
  receipt?: string | null;
}

export interface ReceiptUploadUrl {
  method: string;
  uploadUrl: string;
  objectKey: string;
  expiresIn: number;
  headers: Record<string, string>;
}
