import { STORAGE_KEYS } from './config.js';

export class Cart {
  constructor() {
    this.items = [];
    this._load();
  }

  add(announcement) {
    this.items.push(announcement);
    this._save();
  }

  get count() {
    return this.items.length;
  }

  getAll() {
    return [...this.items];
  }

  removeById(id) {
    this.items = this.items.filter((item) => item.id !== id);
    this._save();
  }

  getTotal() {
    return this.items.reduce((sum, item) => {
      const price = parseFloat(item.price);
      return sum + (isNaN(price) ? 0 : price);
    }, 0);
  }

  clear() {
    this.items = [];
    this._save();
  }

  _load() {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    if (raw) {
      this.items = JSON.parse(raw);
    }
  }

  _save() {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(this.items));
  }
}
