// cypress/e2e/regressionTests.cy.js

import { loginPage } from './pages/LoginPage';
import { inventoryPage } from './pages/InventoryPage';
import { cartPage } from './pages/CartPage';
import { checkoutStepOnePage } from './pages/CheckoutStepOnePage';
import { checkoutOverviewPage } from './pages/CheckoutOverviewPage';
import { checkoutCompletePage } from './pages/CheckoutCompletePage';

describe('SauceDemo Regression Suite', () => {

  before(() => {
    cy.log('=== Starting Regression Test Suite ===');
  });

  beforeEach(() => {
    cy.log('--- New Regression Test ---');
    loginPage.visit();
    loginPage.login('standard_user', 'secret_sauce');
    cy.url().should('include', '/inventory.html');
  });

  afterEach(() => {
    cy.log('--- Regression Test Finished ---');
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  after(() => {
    cy.log('=== Regression Test Suite Finished ===');
  });

  // inventtory page
  describe('Inventory Page - Regression', () => {

    it('Displays inventory list and items', () => {
      inventoryPage.elements.title().should('contain.text', 'Products');
      inventoryPage.elements.inventoryList().should('be.visible');
      inventoryPage.elements.inventoryItems().should('have.length.greaterThan', 0);
    });

    it('Adds single item to cart and shows badge = 1', () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.elements.cartBadge().should('contain.text', '1');
    });

    it('Adds two items to cart and badge = 2', () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.addBikeLightToCart();
      inventoryPage.elements.cartBadge().should('contain.text', '2');
    });

    it('Navigates to cart when clicking cart icon', () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.openCart();
      cy.url().should('include', '/cart.html');
      cartPage.elements.title().should('contain.text', 'Your Cart');
    });

    it('Sorts products by Name (A to Z)', () => {
      inventoryPage.elements.inventoryItems().then(itemsBefore => {
        const firstNameBefore = itemsBefore[0].querySelector('.inventory_item_name').textContent.trim();
        inventoryPage.sortByNameAZ();
        inventoryPage.elements.inventoryItems().then(itemsAfter => {
          const firstNameAfter = itemsAfter[0].querySelector('.inventory_item_name').textContent.trim();
          expect(firstNameAfter.localeCompare(firstNameBefore) <= 0).to.be.true;
        });
      });
    });

  });

  // cart page
  describe('Cart Page - Regression', () => {

    const productName = 'Sauce Labs Backpack';

    it('Cart shows item added from inventory', () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.openCart();

      cartPage.elements.cartItemNames()
        .should('contain.text', productName);
    });

    it('Can remove item from cart using remove button', () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.openCart();

      cartPage.removeItemByName(productName);
      cartPage.elements.cartItems().should('have.length', 0);
    });

    it('Continue Shopping button returns to inventory', () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.openCart();

      cartPage.continueShopping();
      cy.url().should('include', '/inventory.html');
      inventoryPage.elements.title().should('contain.text', 'Products');
    });

    it('Checkout button goes to Checkout Step One', () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.openCart();
      cartPage.goToCheckout();

      cy.url().should('include', '/checkout-step-one.html');
      checkoutStepOnePage.elements.title().should('contain.text', 'Checkout: Your Information');
    });

    it('Cart quantity label shows correct quantity', () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.openCart();

      cartPage.elements.quantityLabels().first().should('contain.text', '1');
    });

  });

  // checkout first step
  describe('Checkout Step One Page - Regression', () => {

    const validUser = {
      firstName: 'Test',
      lastName: 'User',
      postalCode: '12345'
    };

    const goToStepOne = () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.openCart();
      cartPage.goToCheckout();
    };

    it('Requires first name field', () => {
      goToStepOne();
      checkoutStepOnePage.elements.lastNameInput().type(validUser.lastName);
      checkoutStepOnePage.elements.postalCodeInput().type(validUser.postalCode);
      checkoutStepOnePage.continue();

      checkoutStepOnePage.elements.errorMessage()
        .should('be.visible')
        .and('contain.text', 'First Name is required');
    });

    it('Requires last name field', () => {
      goToStepOne();
      checkoutStepOnePage.elements.firstNameInput().type(validUser.firstName);
      checkoutStepOnePage.elements.postalCodeInput().type(validUser.postalCode);
      checkoutStepOnePage.continue();

      checkoutStepOnePage.elements.errorMessage()
        .should('be.visible')
        .and('contain.text', 'Last Name is required');
    });

    it('Requires postal code field', () => {
      goToStepOne();
      checkoutStepOnePage.elements.firstNameInput().type(validUser.firstName);
      checkoutStepOnePage.elements.lastNameInput().type(validUser.lastName);
      checkoutStepOnePage.continue();

      checkoutStepOnePage.elements.errorMessage()
        .should('be.visible')
        .and('contain.text', 'Postal Code is required');
    });

    it('Accepts valid user information and goes to overview', () => {
      goToStepOne();
      checkoutStepOnePage.fillInformation(
        validUser.firstName,
        validUser.lastName,
        validUser.postalCode
      );
      checkoutStepOnePage.continue();

      cy.url().should('include', '/checkout-step-two.html');
      checkoutOverviewPage.elements.title().should('contain.text', 'Checkout: Overview');
    });

    it('Cancel button returns to cart', () => {
      goToStepOne();
      checkoutStepOnePage.cancel();
      cy.url().should('include', '/cart.html');
      cartPage.elements.title().should('contain.text', 'Your Cart');
    });

  });

  // checkout second step
  describe('Checkout Overview Page - Regression', () => {

    const goToOverview = () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.openCart();
      cartPage.goToCheckout();
      checkoutStepOnePage.fillInformation('Test', 'User', '12345');
      checkoutStepOnePage.continue();
    };

    it('Shows product summary in overview', () => {
      goToOverview();
      checkoutOverviewPage.elements.summaryItems()
        .should('have.length.greaterThan', 0);
    });

    it('Shows payment information section', () => {
      goToOverview();
      checkoutOverviewPage.elements.paymentInfo().should('be.visible');
    });

    it('Shows item total with correct label', () => {
      goToOverview();
      checkoutOverviewPage.elements.itemTotal()
        .should('contain.text', 'Item total');
    });

    it('Cancel button returns to inventory page', () => {
      goToOverview();
      checkoutOverviewPage.cancel();

      cy.url().should('include', '/inventory.html');
      inventoryPage.elements.title().should('contain.text', 'Products');
    });

    it('Finish button goes to complete page', () => {
      goToOverview();
      checkoutOverviewPage.finish();

      cy.url().should('include', '/checkout-complete.html');
      checkoutCompletePage.elements.completeHeader()
        .should('contain.text', 'Thank you for your order!');
    });

  });

  // checkout complete page
  describe('Checkout Complete Page - Regression', () => {

    const completeOrder = () => {
      inventoryPage.addBackpackToCart();
      inventoryPage.openCart();
      cartPage.goToCheckout();
      checkoutStepOnePage.fillInformation('Test', 'User', '12345');
      checkoutStepOnePage.continue();
      checkoutOverviewPage.finish();
    };

    it('Shows correct URL for complete page', () => {
      completeOrder();
      cy.url().should('include', '/checkout-complete.html');
    });

    it('Displays thank you header', () => {
      completeOrder();
      checkoutCompletePage.elements.completeHeader()
        .should('be.visible')
        .and('contain.text', 'Thank you for your order!');
    });

    it('Displays complete info text', () => {
      completeOrder();
      checkoutCompletePage.elements.completeText()
        .should('be.visible');
    });

    it('Back Home button returns to inventory', () => {
      completeOrder();
      checkoutCompletePage.goBackHome();

      cy.url().should('include', '/inventory.html');
      inventoryPage.elements.title().should('contain.text', 'Products');
    });

    it('After completing, cart is empty', () => {
      completeOrder();
      checkoutCompletePage.goBackHome();
      inventoryPage.elements.cartBadge().should('not.exist');
    });

  });

});
