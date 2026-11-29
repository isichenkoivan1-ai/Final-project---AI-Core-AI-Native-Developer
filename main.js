import { Auth } from './auth.js';
import { Cart } from './cart.js';
import { Menu } from './menu.js';
import { Categories } from './categories.js';
import { Search } from './search.js';
import { Blog } from './blog.js';
import { Purchases } from './purchases.js';

class App {
  constructor() {
    this.screens = {
      login: document.getElementById('login-screen'),
      profile: document.getElementById('profile-screen'),
      menu: document.getElementById('menu-screen'),
      categories: document.getElementById('categories-screen'),
      search: document.getElementById('search-screen'),
      blogList: document.getElementById('blog-list-screen'),
      blogDetail: document.getElementById('blog-detail-screen'),
      purchases: document.getElementById('purchases-screen'),
    };

    this.profileValue = document.getElementById('profile-username');
    this.menuBtn = document.getElementById('menu-btn');
    this.profilePicMenu = document.getElementById('profile-pic-menu');
    this.cartCountEl = document.getElementById('cart-count');
    this.cartBtn = document.getElementById('cart-btn');

    this.cartCountCategories = document.getElementById('categories-cart-count');
    this.cartCountSearch = document.getElementById('search-cart-count');

    this.cart = new Cart();

    this.auth = new Auth(
      document.getElementById('username-input'),
      document.getElementById('password-input'),
      document.getElementById('login-btn'),
      document.getElementById('login-error')
    );

    this.menu = new Menu(
      {
        categories: document.getElementById('nav-categories'),
        blog: document.getElementById('nav-blog'),
        search: document.getElementById('nav-search')
      },
      this.profilePicMenu,
      this.cart
    );

    this.categories = new Categories(
      document.getElementById('food-grid'),
      this.cart,
      this.cartCountCategories
    );

    this.search = new Search(
      document.getElementById('search-input'),
      document.getElementById('search-results'),
      this.cart,
      this.cartCountSearch
    );

    this.blog = new Blog(
      document.getElementById('blog-list'),
      document.getElementById('blog-detail')
    );

    this.blog.onArticleClick = () => {
      this.navigate('blogDetail');
    };

    this.purchases = new Purchases(
      document.getElementById('purchases-list'),
      document.getElementById('buy-btn'),
      document.getElementById('back-btn'),
      this.cart
    );
    this.purchases.setTotalElement(document.getElementById('purchase-total'));

    this._bindEvents();
    this._updateCartCount();
  }

  _bindEvents() {
    this.auth.onLoginSuccess = (username) => {
      this.profileValue.textContent = username;
      this.navigate('profile');
    };

    this.menuBtn.addEventListener('click', () => {
      this.navigate('menu');
    });

    this.profilePicMenu.addEventListener('click', () => {
      this.navigate('profile');
    });

    this.cartBtn.addEventListener('click', () => {
      this.navigate('purchases');
      this.purchases.render();
    });

    this.menu.navButtons.categories.addEventListener('click', () => {
      this.navigate('categories');
      this._updateCartCount();
    });

    this.menu.navButtons.blog.addEventListener('click', () => {
      this.navigate('blogList');
    });

    this.menu.navButtons.search.addEventListener('click', () => {
      this.navigate('search');
    });

    document.getElementById('categories-back-btn').addEventListener('click', () => {
      this.navigate('menu');
    });

    document.getElementById('categories-cart-btn').addEventListener('click', () => {
      this.navigate('purchases');
      this.purchases.render();
    });

    document.getElementById('filter-all').addEventListener('click', () => {
      this._setActiveFilter('filter-all');
      this.categories.setFilter('all');
    });

    document.getElementById('filter-breakfast').addEventListener('click', () => {
      this._setActiveFilter('filter-breakfast');
      this.categories.setFilter('breakfast');
    });

    document.getElementById('filter-lunch').addEventListener('click', () => {
      this._setActiveFilter('filter-lunch');
      this.categories.setFilter('lunch');
    });

    document.getElementById('filter-dinner').addEventListener('click', () => {
      this._setActiveFilter('filter-dinner');
      this.categories.setFilter('dinner');
    });

    document.getElementById('search-back-btn').addEventListener('click', () => {
      this.search.clear();
      this.navigate('menu');
    });

    document.getElementById('search-cart-btn').addEventListener('click', () => {
      this.navigate('purchases');
      this.purchases.render();
    });

    document.getElementById('blog-back-btn').addEventListener('click', () => {
      this.navigate('menu');
    });

    document.getElementById('blog-detail-back-btn').addEventListener('click', () => {
      this.navigate('blogList');
    });

    document.getElementById('back-btn').addEventListener('click', () => {
      this.navigate('menu');
    });

    this.purchases.onCartCleared = () => {
      this._updateCartCount();
    };

    this.purchases.onCartChanged = () => {
      this._updateCartCount();
    };
  }

  _setActiveFilter(activeId) {
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.classList.remove('active');
    });
    const activeBtn = document.getElementById(activeId);
    if (activeBtn) {
      activeBtn.classList.add('active');
    }
  }

  _updateCartCount() {
    this.cartCountEl.textContent = this.cart.count;
    if (this.cartCountCategories) {
      this.cartCountCategories.textContent = this.cart.count;
    }
    if (this.cartCountSearch) {
      this.cartCountSearch.textContent = this.cart.count;
    }
  }

  navigate(screenName) {
    Object.values(this.screens).forEach((s) => s.classList.add('hidden'));
    this.screens[screenName].classList.remove('hidden');
    this._updateCartCount();
  }
}

document.addEventListener('DOMContentLoaded', () => new App());
