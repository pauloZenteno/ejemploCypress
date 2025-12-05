// cypress/pages/InventoryPage.js
class InventoryPage {
  elements = {
    title: () => cy.get('.title'),
    inventoryList: () => cy.get('.inventory_list'),
    inventoryItems: () => cy.get('.inventory_item'),
    cartBadge: () => cy.get('[data-test="shopping-cart-link"] span, .shopping_cart_badge'),
    cartLink: () => cy.get('[data-test="shopping-cart-link"], .shopping_cart_link'),
    sortDropdown: () => cy.get('[data-test="product-sort-container"]'),
    backpackAddToCartBtn: () => cy.get('[data-test="add-to-cart-sauce-labs-backpack"]'),
    bikeLightAddToCartBtn: () => cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]'),
    backpackRemoveBtn: () => cy.get('[data-test="remove-sauce-labs-backpack"]')
  }

  visitDirect() {
    cy.visit('https://www.saucedemo.com/inventory.html');
  }

  addBackpackToCart() {
    this.elements.backpackAddToCartBtn().click();
  }

  addBikeLightToCart() {
    this.elements.bikeLightAddToCartBtn().click();
  }

  openCart() {
    this.elements.cartLink().click();
  }

  sortByNameAZ() {
    this.elements.sortDropdown().select('Name (A to Z)');
  }
}

export const inventoryPage = new InventoryPage();
