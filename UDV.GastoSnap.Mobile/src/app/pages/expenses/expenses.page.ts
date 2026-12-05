import { addIcons } from 'ionicons';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, DecimalPipe } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { environment } from '../../../environments/environment';
import { Router, RouterLink } from '@angular/router';
import { StorageService } from '../../core/services/storage.service';
import { ExpenseService } from '../../core/services/expense.service';
import { CATEGORY_LABELS, Expense, ExpenseCategory } from '../../core/models/expense.model';
import { add, trashOutline, logOutOutline, receiptOutline } from 'ionicons/icons';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent,
  IonList, IonItem, IonItemSliding, IonItemOptions, IonItemOption,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonChip, IonIcon, IonThumbnail, IonImg, IonFab, IonFabButton,
  IonNote, IonText, IonSelect, IonSelectOption,
  AlertController, LoadingController, ToastController,
} from '@ionic/angular';

type CategoryFilter = ExpenseCategory | 'ALL';

@Component({
  selector: 'app-expenses',
  templateUrl: './expenses.page.html',
  styleUrls: ['./expenses.page.scss'],
  imports: [
    DatePipe, DecimalPipe, RouterLink, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent,
    IonList, IonItem, IonItemSliding, IonItemOptions, IonItemOption,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonChip, IonIcon, IonThumbnail, IonImg, IonFab, IonFabButton,
    IonNote, IonText, IonSelect, IonSelectOption,
  ],
})
export class ExpensesPage {
  private readonly _expenses = inject(ExpenseService);
  private readonly _auth = inject(AuthService);
  private readonly _storage = inject(StorageService);
  private readonly _router = inject(Router);
  private readonly _alertCtrl = inject(AlertController);
  private readonly _loadingCtrl = inject(LoadingController);
  private readonly _toastCtrl = inject(ToastController);
  private readonly _cdr = inject(ChangeDetectorRef);

  readonly carneLast4 = environment.carneLast4;
  readonly categoryLabels = CATEGORY_LABELS;
  readonly categories = Object.values(ExpenseCategory);

  expenses: Expense[] = [];
  selectedCategory: CategoryFilter = 'ALL';
  userLabel = '';
  loaded = false;
  private loading = false;

  constructor() {
    addIcons({ add, trashOutline, logOutOutline, receiptOutline });
  }

  ionViewWillEnter(): void {
    void this.refresh();
  }

  private async refresh(): Promise<void> {
    this.userLabel = (await this._storage.getUserEmail()) ?? 'Usuario';
    this._cdr.markForCheck();
    await this.load();
  }

  get filteredExpenses(): Expense[] {
    if (this.selectedCategory === 'ALL') return this.expenses;
    return this.expenses.filter((e) => e.category === this.selectedCategory);
  }

  get total(): number {
    return this.filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  }

  private async load(): Promise<void> {
    if (this.loading) return;
    this.loading = true;
    const loading = await this._loadingCtrl.create({ message: 'Cargando gastos...' });
    await loading.present();
    try {
      const result = await this._expenses.list(1, 50);
      this.expenses = result.data;
    } catch {
      await this.showToast('No se pudieron cargar los gastos.', 'danger');
    } finally {
      this.loaded = true;
      this.loading = false;
      this._cdr.markForCheck();
      await loading.dismiss();
    }
  }

  async confirmDelete(expense: Expense, sliding: IonItemSliding): Promise<void> {
    await sliding.close();
    const alert = await this._alertCtrl.create({
      header: 'Eliminar gasto',
      message: `¿Seguro que deseas eliminar "${expense.description}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.remove(expense) },
      ],
    });
    await alert.present();
  }

  private async remove(expense: Expense): Promise<void> {
    try {
      await this._expenses.delete(expense.id);
      this.expenses = this.expenses.filter((e) => e.id !== expense.id);
      this._cdr.markForCheck();
      await this.showToast('Gasto eliminado.', 'success');
    } catch {
      await this.showToast('No se pudo eliminar el gasto.', 'danger');
    }
  }

  async logout(): Promise<void> {
    await this._auth.logout();
    await this._router.navigateByUrl('/login', { replaceUrl: true });
  }

  private async showToast(message: string, color: string): Promise<void> {
    const toast = await this._toastCtrl.create({ message, duration: 2200, color });
    await toast.present();
  }
}
