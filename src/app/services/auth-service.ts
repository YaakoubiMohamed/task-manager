import { inject, Injectable, signal } from '@angular/core';
import { Auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, UserCredential } from '@angular/fire/auth';

export interface RegisterData {
  email: string;
  password: string;
  displayName?: string;
}

export interface AuthResult {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly auth = inject(Auth);

  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);

  async signin(email: string, password: string): Promise<AuthResult> {
    this.isLoading.set(true);
    this.error.set(null);

    try {
      const credentials: UserCredential = await signInWithEmailAndPassword(this.auth, email, password);
      console.log('Login successful', credentials);
      return { success: true, message: 'Login successful' };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      console.error('Login failed', err);
      this.error.set(errorMessage);
      return { success: false, message: `Login failed: ${errorMessage}` };
    } finally {
      this.isLoading.set(false);
    }
  }

  async register(userData: RegisterData): Promise<AuthResult> {
    this.isLoading.set(true);
    this.error.set(null);

    try {
      const newUser: UserCredential = await createUserWithEmailAndPassword(this.auth, userData.email, userData.password);
      console.log('Registration successful', newUser);
      return { success: true, message: 'Registration successful' };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      console.error('Registration failed', err);
      this.error.set(errorMessage);
      return { success: false, message: `Registration failed: ${errorMessage}` };
    } finally {
      this.isLoading.set(false);
    }
  }
}
