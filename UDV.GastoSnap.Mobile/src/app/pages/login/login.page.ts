import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
  IonInput, IonButton, IonText, LoadingController, ToastController,
} from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    FormsModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
    IonInput, IonButton, IonText,
  ],
})
export class LoginPage {
  private readonly _auth = inject(AuthService);
  private readonly _router = inject(Router);
  private readonly _loadingCtrl = inject(LoadingController);
  private readonly _toastCtrl = inject(ToastController);

  email = '';
  password = '';
  submitting = false;

  async onSubmit(form: NgForm): Promise<void> {
    if (form.invalid || this.submitting) return;

    this.submitting = true;
    const loading = await this._loadingCtrl.create({ message: 'Iniciando sesión...' });
    await loading.present();

    try {
      await this._auth.login({ email: this.email, password: this.password });
      await loading.dismiss();
      await this._router.navigateByUrl('/expenses', { replaceUrl: true });
    } catch {
      await loading.dismiss();
      await this.showError('Credenciales inválidas. Verifica tu correo y contraseña.');
    } finally {
      this.submitting = false;
    }
  }

  private async showError(message: string): Promise<void> {
    const toast = await this._toastCtrl.create({ message, duration: 2500, color: 'danger' });
    await toast.present();
  }
}
