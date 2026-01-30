import { Injectable, signal, WritableSignal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private readonly SESSION_KEY = 'sessionKey';
  isLoggedIn: WritableSignal<boolean> = signal<boolean>(false);

  constructor() {
    const savedSession = localStorage.getItem(this.SESSION_KEY);
    if (savedSession) {
      this.isLoggedIn.set(true);
    }
  }

  // 保存 session key 並設置登錄狀態
  setSession(sessionKey: string) {
    localStorage.setItem(this.SESSION_KEY, sessionKey);
    this.isLoggedIn.set(true);
  }

  // 清除 session key 並設置登出狀態
  clearSession() {
    localStorage.removeItem(this.SESSION_KEY);
    this.isLoggedIn.set(false);
  }

  // 獲取是否登錄信號
  getIsLoggedIn(): boolean {
    return this.isLoggedIn();
  }

  // 獲取 session key
  getSessionKey(): string | null {
    return localStorage.getItem(this.SESSION_KEY);
  }
}
