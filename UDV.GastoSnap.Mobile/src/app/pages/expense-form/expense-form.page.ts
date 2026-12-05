import { addIcons } from 'ionicons';
import { Router } from '@angular/router';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { camera, cameraReverse, closeCircle } from 'ionicons/icons';
import { ExpenseService } from '../../core/services/expense.service';
import { CameraService, CapturedPhoto } from '../../core/services/camera.service';
import { CATEGORY_LABELS, ExpenseCategory } from '../../core/models/expense.model';
import { maxTwoDecimals, notFutureDate } from '../../core/validators/expense.validators';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  LoadingController, ToastController,
  IonList, IonItem, IonInput, IonSelect, IonSelectOption, IonTextarea,
  IonDatetime, IonButton, IonText, IonIcon, IonImg, IonNote, IonLabel,
  IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent,
} from '@ionic/angular';

const RECEIPT_REQUIRED_AMOUNT = 100;

@Component({
  selector: 'app-expense-form',
  templateUrl: './expense-form.page.html',
  styleUrls: ['./expense-form.page.scss'],
  imports: [
    ReactiveFormsModule,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent,
    IonList, IonItem, IonInput, IonSelect, IonSelectOption, IonTextarea,
    IonDatetime, IonButton, IonText, IonIcon, IonImg, IonNote, IonLabel,
  ],
})
export class ExpenseFormPage implements OnInit {
  private readonly _fb = inject(FormBuilder);
  private readonly _expenses = inject(ExpenseService);
  private readonly _camera = inject(CameraService);
  private readonly _router = inject(Router);
  private readonly _loadingCtrl = inject(LoadingController);
  private readonly _toastCtrl = inject(ToastController);
  private readonly _cdr = inject(ChangeDetectorRef);

  readonly categories = Object.values(ExpenseCategory);
  readonly categoryLabels = CATEGORY_LABELS;
  readonly maxDate = new Date().toISOString();

  form!: FormGroup;
  photo: CapturedPhoto | null = null;
  submitting = false;

  constructor() {
    addIcons({ camera, cameraReverse, closeCircle });
  }

  ngOnInit(): void {
    this.form = this._fb.group({
      description: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      amount: [null, [Validators.required, maxTwoDecimals]],
      category: [null, [Validators.required]],
      date: [new Date().toISOString(), [Validators.required, notFutureDate]],
      note: ['', [Validators.maxLength(150)]],
    });

    this.form.get('category')!.valueChanges.subscribe((value: ExpenseCategory) => {
      const note = this.form.get('note')!;
      const validators = [Validators.maxLength(150)];
      if (value === ExpenseCategory.OTHER) validators.push(Validators.required);
      note.setValidators(validators);
      note.updateValueAndValidity();
    });
  }

  get photoRequired(): boolean {
    return Number(this.form?.get('amount')?.value ?? 0) >= RECEIPT_REQUIRED_AMOUNT;
  }

  get canSubmit(): boolean {
    return this.form.valid && !(this.photoRequired && !this.photo) && !this.submitting;
  }

  controlInvalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && c.touched;
  }

  async takePhoto(): Promise<void> {
    try {
      this.photo = await this._camera.capture();
      this._cdr.detectChanges();
    } catch {
      await this.showToast('No se pudo acceder a la cámara o se canceló la captura.', 'warning');
    }
  }

  removePhoto(): void {
    this.photo = null;
  }

  async save(): Promise<void> {
    if (!this.canSubmit) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const loading = await this._loadingCtrl.create({ message: 'Guardando gasto...' });
    await loading.present();

    try {
      let receiptKey: string | null = null;

      if (this.photo) {
        const target = await this._expenses.requestReceiptUploadUrl(this.photo.fileName, this.photo.contentType);
        await this._expenses.uploadReceipt(target, this.photo.blob);
        receiptKey = target.objectKey;
      }

      const raw = this.form.value;
      await this._expenses.create({
        description: raw.description,
        amount: Number(raw.amount),
        category: raw.category,
        date: new Date(raw.date).toISOString(),
        note: raw.note?.trim() || null,
        receipt: receiptKey,
      });

      await loading.dismiss();
      await this.showToast('Gasto guardado correctamente.', 'success');
      await this._router.navigateByUrl('/expenses', { replaceUrl: true });
    } catch {
      await loading.dismiss();
      await this.showToast('No se pudo guardar el gasto. Intenta de nuevo.', 'danger');
    } finally {
      this.submitting = false;
    }
  }

  private async showToast(message: string, color: string): Promise<void> {
    const toast = await this._toastCtrl.create({ message, duration: 2500, color });
    await toast.present();
  }
}
