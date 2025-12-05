// cypress/pages/CheckoutCompletePage.js
class CheckoutCompletePage {
  elements = {
    title: () => cy.get('.title'),
    completeHeader: () => cy.get('[data-test="complete-header"]'),
    completeText: () => cy.get('.complete-text'),
    backHomeButton: () => cy.get('[data-test="back-to-products"]')
  }

  goBackHome() {
    this.elements.backHomeButton().click();
  }
}

export const checkoutCompletePage = new CheckoutCompletePage();
