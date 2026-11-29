export class Menu {
  constructor(navButtons, profilePicElement, cart) {
    this.navButtons = navButtons;
    this.profilePicElement = profilePicElement;
    this.cart = cart;
  }

  updateCartCount(cartCountElement) {
    if (cartCountElement) {
      cartCountElement.textContent = this.cart.count;
    }
  }
}
