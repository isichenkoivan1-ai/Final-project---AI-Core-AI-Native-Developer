import { STORAGE_KEYS } from './config.js';

export class Auth {
  constructor(usernameInput, passwordInput, loginBtn, errorElement) {
    this.usernameInput = usernameInput;
    this.passwordInput = passwordInput;
    this.loginBtn = loginBtn;
    this.errorElement = errorElement;

    this.storedUsername = localStorage.getItem(STORAGE_KEYS.USERNAME);
    this.storedPassword = localStorage.getItem(STORAGE_KEYS.PASSWORD);

    this.loginBtn.addEventListener('click', () => this.handleLogin());
  }

  handleLogin() {
    const inputUsername = this.usernameInput.value.trim();
    const inputPassword = this.passwordInput.value;

    if (!inputUsername || !inputPassword) {
      this._showError();
      return;
    }

    if (!this.storedUsername && !this.storedPassword) {
      localStorage.setItem(STORAGE_KEYS.USERNAME, inputUsername);
      localStorage.setItem(STORAGE_KEYS.PASSWORD, inputPassword);
      this.storedUsername = inputUsername;
      this.storedPassword = inputPassword;
      this._clearError();
      if (this.onLoginSuccess) {
        this.onLoginSuccess(inputUsername);
      }
    } else {
      if (inputUsername === this.storedUsername && inputPassword === this.storedPassword) {
        this._clearError();
        if (this.onLoginSuccess) {
          this.onLoginSuccess(inputUsername);
        }
      } else {
        this._showError();
      }
    }
  }

  _showError() {
    this.errorElement.classList.remove('hidden');
  }

  _clearError() {
    this.errorElement.classList.add('hidden');
  }
}
