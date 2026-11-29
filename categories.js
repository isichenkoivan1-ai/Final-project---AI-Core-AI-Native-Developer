import { FOOD_ITEMS } from './config.js';

export class Categories {
  constructor(gridElement, cart, cartCountElement) {
    this.grid = gridElement;
    this.cart = cart;
    this.cartCountElement = cartCountElement;
    this.activeCategory = 'all';

    this._renderItems();
  }

  setFilter(categoryId) {
    this.activeCategory = categoryId;
    this._renderItems();
  }

  updateCartCount() {
    if (this.cartCountElement) {
      this.cartCountElement.textContent = this.cart.count;
    }
  }

  _getFilteredItems() {
    if (this.activeCategory === 'all') {
      return FOOD_ITEMS;
    }
    return FOOD_ITEMS.filter((item) => item.category === this.activeCategory);
  }

  _renderItems() {
    const items = this._getFilteredItems();
    this.grid.innerHTML = '';

    if (items.length === 0) {
      this.grid.innerHTML = '<p class="empty-msg">Нічого не знайдено</p>';
      return;
    }

    items.forEach((item) => {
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

      this.grid.appendChild(card);
    });
  }
}
