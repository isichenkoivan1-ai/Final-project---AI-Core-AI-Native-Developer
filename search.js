import { FOOD_ITEMS, FOOD_CATEGORIES } from './config.js';

export class Search {
  constructor(inputElement, resultsElement, cart, cartCountElement) {
    this.input = inputElement;
    this.results = resultsElement;
    this.cart = cart;
    this.cartCountElement = cartCountElement;
    this.allItems = FOOD_ITEMS;

    this.input.addEventListener('input', () => this._onSearch());
  }

  updateCartCount() {
    if (this.cartCountElement) {
      this.cartCountElement.textContent = this.cart.count;
    }
  }

  clear() {
    this.input.value = '';
    this._renderResults([]);
  }

  _onSearch() {
    const query = this.input.value.trim().toLowerCase();
    const results = this._search(query);
    this._renderResults(results);
  }

  _search(query) {
    if (!query) {
      return [];
    }

    const category = FOOD_CATEGORIES.find(
      (cat) => cat.name.toLowerCase() === query
    );

    if (category) {
      return this.allItems.filter((item) => item.category === category.id);
    }

    return this.allItems.filter((item) =>
      item.title.toLowerCase().startsWith(query)
    );
  }

  _renderResults(results) {
    this.results.innerHTML = '';

    if (results.length === 0) {
      if (this.input.value.trim()) {
        this.results.innerHTML = '<p class="empty-msg">Нічого не знайдено</p>';
      }
      return;
    }

    results.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'food-item';

      card.innerHTML = `
        <div class="food-emoji">${item.emoji}</div>
        <div class="food-title">${item.title}</div>
        <div class="food-price">${item.price}</div>
        <button class="food-cart" type="button" aria-label="Додати в кошик">🛒</button>
      `;

      const cartBtn = card.querySelector('.food-cart');
      cartBtn.addEventListener('click', () => {
        this.cart.add(item);
        this.updateCartCount();
      });

      this.results.appendChild(card);
    });
  }
}
