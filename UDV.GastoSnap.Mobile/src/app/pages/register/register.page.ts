import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
  IonInput, IonButton, IonText, IonButtons, IonBackButton,
  LoadingController, ToastController,
} from '@ionic/angular';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [
    FormsModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
    IonInput, IonButton, IonText, IonButtons, IonBackButton,
  ],
})
export class RegisterPage {
  private readonly _auth = inject(AuthService);
  private readonly _router = inject(Router);
  private readonly _loadingCtrl = inject(LoadingController);
  private readonly _toastCtrl = inject(ToastController);

  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  submitting = false;

  get passwordsMismatch(): boolean {
    return this.confirmPassword.length > 0 && this.password !== this.confirmPassword;
  }

  async onSubmit(form: NgForm): Promise<void> {
    if (form.invalid || this.passwordsMismatch || this.submitting) return;

    this.submitting = true;
    const loading = await this._loadingCtrl.create({ message: 'Creando cuenta...' });
    await loading.present();

    try {
      await this._auth.register({ email: this.email, username: this.username, password: this.password });
      await loading.dismiss();
      await this.showToast('Cuenta creada. Ya puedes iniciar sesión.', 'success');
      await this._router.navigateByUrl('/login', { replaceUrl: true });
    } catch (error) {
      await loading.dismiss();
      const message = error instanceof HttpErrorResponse && error.status === 409
        ? 'Ese correo ya está registrado.'
        : 'No se pudo crear la cuenta. Intenta de nuevo.';
      await this.showToast(message, 'danger');
    } finally {
      this.submitting = false;
    }
  }

  private async showToast(message: string, color: string): Promise<void> {
    const toast = await this._toastCtrl.create({ message, duration: 2500, color });
    await toast.present();
  }
}
