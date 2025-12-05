// cypress/pages/CartPage.js
class CartPage {
  elements = {
    title: () => cy.get('.title'),
    cartItems: () => cy.get('.cart_item'),
    cartItemNames: () => cy.get('.inventory_item_name'),
    quantityLabels: () => cy.get('.cart_quantity'),
    checkoutButton: () => cy.get('[data-test="checkout"]'),
    continueShoppingButton: () => cy.get('[data-test="continue-shopping"]')
  }

  goToCheckout() {
    this.elements.checkoutButton().click();
  }

  continueShopping() {
    this.elements.continueShoppingButton().click();
  }

  removeItemByName(name) {
    cy.contains('.cart_item', name)
      .find('button')
      .click();
  }
}

export const cartPage = new CartPage();
    