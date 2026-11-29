export class Purchases {
  constructor(container, buyBtn, backBtn, cart) {
    this.container = container;
    this.buyBtn = buyBtn;
    this.backBtn = backBtn;
    this.cart = cart;
    this.totalElement = null;

    this.buyBtn.addEventListener('click', () => this.handleBuy());
  }

  setTotalElement(element) {
    this.totalElement = element;
    this._updateTotal();
  }

  render() {
    const items = this.cart.getAll();
    this.container.innerHTML = '';

    if (items.length === 0) {
      this.container.innerHTML = '<p class="empty-msg">Кошик порожній</p>';
      this._updateTotal();
      return;
    }

    const counts = {};
    items.forEach((item) => {
      counts[item.id] = (counts[item.id] || 0) + 1;
    });

    const uniqueIds = [...new Set(items.map((i) => i.id))];

    uniqueIds.forEach((id) => {
      const item = items.find((i) => i.id === id);
      const count = counts[id];

      const row = document.createElement('div');
      row.className = 'purchase-item';

      row.innerHTML = `
        <div class="purchase-emoji">${item.emoji}</div>
        <div class="purchase-info">
          <div class="purchase-title">${item.title}</div>
          <div class="purchase-price">${item.price}</div>
        </div>
        <div class="purchase-count">x${count}</div>
        <button class="purchase-remove" type="button" aria-label="Видалити">✕</button>
      `;

      const removeBtn = row.querySelector('.purchase-remove');
      removeBtn.addEventListener('click', () => {
        this.cart.removeById(id);
        this.render();
        this._updateTotal();
        if (this.onCartChanged) {
          this.onCartChanged();
        }
      });

      this.container.appendChild(row);
    });

    this._updateTotal();
  }

  _updateTotal() {
    if (this.totalElement) {
      this.totalElement.textContent = this.cart.getTotal() + '₴';
    }
  }

  handleBuy() {
    this.cart.clear();
    this.render();
    this._updateTotal();
    if (this.onCartCleared) {
      this.onCartCleared();
    }
  }
}
