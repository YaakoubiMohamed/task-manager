import { Component, inject, signal } from '@angular/core';
import { Auth, authState } from '@angular/fire/auth';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly auth = inject(Auth);
  private readonly authState$ = authState(this.auth);

  protected readonly currentUser = toSignal(this.authState$);
  protected readonly welcomeMessage = signal('Welcome to Task Manager');
}
