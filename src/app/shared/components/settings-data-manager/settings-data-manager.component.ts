/**
 * Settings Data Manager
 * Simple frontend CRUD for arbitrary key/value settings (admin + employee use)
 */
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface KV { id: number; key: string; value: string; }

@Component({
  selector: 'app-settings-data-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings-data-manager.html',
  styleUrls: ['./settings-data-manager.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettingsDataManagerComponent {
  private nextId = 1;
  items = signal<KV[]>([]);

  newKey = signal('');
  newValue = signal('');
  editId = signal<number | null>(null);

  addItem(): void {
    const k = this.newKey();
    const v = this.newValue();
    if (!k.trim()) return;
    this.items.update(list => [...list, { id: this.nextId++, key: k.trim(), value: v }]);
    this.newKey.set('');
    this.newValue.set('');
  }

  removeItem(id: number): void {
    this.items.update(list => list.filter(i => i.id !== id));
  }

  startEdit(item: KV): void {
    this.editId.set(item.id);
    this.newKey.set(item.key);
    this.newValue.set(item.value);
  }

  saveEdit(): void {
    const id = this.editId();
    if (id == null) return;
    const k = this.newKey();
    const v = this.newValue();
    this.items.update(list => list.map(i => i.id === id ? { ...i, key: k, value: v } : i));
    this.cancelEdit();
  }

  cancelEdit(): void {
    this.editId.set(null);
    this.newKey.set('');
    this.newValue.set('');
  }
}
