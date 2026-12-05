import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

const USER_EMAIL_KEY = 'userEmail';
const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

@Injectable({ providedIn: 'root' })
export class StorageService {
  async setSession(accessToken: string, refreshToken: string, email: string): Promise<void> {
    await Preferences.set({ key: ACCESS_TOKEN_KEY, value: accessToken });
    await Preferences.set({ key: REFRESH_TOKEN_KEY, value: refreshToken });
    await Preferences.set({ key: USER_EMAIL_KEY, value: email });
  }

  async getAccessToken(): Promise<string | null> {
    const { value } = await Preferences.get({ key: ACCESS_TOKEN_KEY });
    return value;
  }

  async getUserEmail(): Promise<string | null> {
    const { value } = await Preferences.get({ key: USER_EMAIL_KEY });
    return value;
  }

  async clear(): Promise<void> {
    await Preferences.remove({ key: ACCESS_TOKEN_KEY });
    await Preferences.remove({ key: REFRESH_TOKEN_KEY });
    await Preferences.remove({ key: USER_EMAIL_KEY });
  }
}
