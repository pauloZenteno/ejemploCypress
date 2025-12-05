// cypress/pages/CheckoutOverviewPage.js
class CheckoutOverviewPage {
  elements = {
    title: () => cy.get('.title'),
    summaryItems: () => cy.get('.cart_item'),
    paymentInfo: () => cy.get('.summary_info').contains('Payment'),
    finishButton: () => cy.get('[data-test="finish"]'),
    cancelButton: () => cy.get('[data-test="cancel"]'),
    itemTotal: () => cy.get('.summary_subtotal_label')
  }

  finish() {
    this.elements.finishButton().click();
  }

  cancel() {
    this.elements.cancelButton().click();
  }
}

export const checkoutOverviewPage = new CheckoutOverviewPage();
