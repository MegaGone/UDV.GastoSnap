import { firstValueFrom } from 'rxjs';
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { CreateExpensePayload, Expense, PaginatedExpenses, ReceiptUploadUrl } from '../models/expense.model';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private readonly _http = inject(HttpClient);
  private readonly _baseUrl = `${environment.apiUrl}/expenses`;

  list(page = 1, limit = 10): Promise<PaginatedExpenses> {
    const params = new HttpParams().set('page', page).set('limit', limit);
    return firstValueFrom(this._http.get<PaginatedExpenses>(this._baseUrl, { params }));
  }

  create(payload: CreateExpensePayload): Promise<Expense> {
    return firstValueFrom(this._http.post<Expense>(this._baseUrl, payload));
  }

  delete(id: string): Promise<void> {
    return firstValueFrom(this._http.delete<void>(`${this._baseUrl}/${id}`));
  }

  requestReceiptUploadUrl(fileName: string, contentType: string): Promise<ReceiptUploadUrl> {
    return firstValueFrom(
      this._http.post<ReceiptUploadUrl>(`${this._baseUrl}/receipt-upload-url`, { fileName, contentType }),
    );
  }

  async uploadReceipt(target: ReceiptUploadUrl, blob: Blob): Promise<void> {
    await firstValueFrom(
      this._http.put(target.uploadUrl, blob, { headers: target.headers, responseType: 'text' }),
    );
  }
}
