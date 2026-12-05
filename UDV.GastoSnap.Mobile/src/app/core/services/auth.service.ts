import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { StorageService } from './storage.service';
import { environment } from '../../../environments/environment';
import { AuthTokens, LoginPayload, RegisterPayload } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _http = inject(HttpClient);
  private readonly _storage = inject(StorageService);
  private readonly _baseUrl = `${environment.apiUrl}/auth`;

  register(payload: RegisterPayload): Promise<{ email: string; username: string }> {
    return firstValueFrom(
      this._http.post<{ email: string; username: string }>(`${this._baseUrl}/register`, payload),
    );
  }

  async login(payload: LoginPayload): Promise<void> {
    const tokens = await firstValueFrom(
      this._http.post<AuthTokens>(`${this._baseUrl}/login`, payload),
    );
    await this._storage.setSession(tokens.accessToken, tokens.refreshToken, payload.email);
  }

  async logout(): Promise<void> {
    await this._storage.clear();
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await this._storage.getAccessToken();
    return !!token;
  }
}
