// cypress/pages/CheckoutStepOnePage.js
class CheckoutStepOnePage {
  elements = {
    title: () => cy.get('.title'),
    firstNameInput: () => cy.get('[data-test="firstName"]'),
    lastNameInput: () => cy.get('[data-test="lastName"]'),
    postalCodeInput: () => cy.get('[data-test="postalCode"]'),
    continueButton: () => cy.get('[data-test="continue"]'),
    cancelButton: () => cy.get('[data-test="cancel"]'),
    errorMessage: () => cy.get('[data-test="error"]')
  }

  fillInformation(firstName, lastName, postalCode) {
    this.elements.firstNameInput().clear().type(firstName);
    this.elements.lastNameInput().clear().type(lastName);
    this.elements.postalCodeInput().clear().type(postalCode);
  }

  continue() {
    this.elements.continueButton().click();
  }

  cancel() {
    this.elements.cancelButton().click();
  }
}

export const checkoutStepOnePage = new CheckoutStepOnePage();
