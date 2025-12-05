// cypress/e2e/smokeTests.cy.js

describe('SauceDemo Smoke Tests', () => {

  // hooks
  before(() => {
    cy.log('=== Starting Smoke Test Suite ===');
  });

  beforeEach(() => {
    cy.log('--- New Smoke Test ---');
    cy.visit('https://www.saucedemo.com/');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
  });

  afterEach(() => {
    cy.log('--- Smoke Test Finished ---');
  });

  after(() => {
    cy.log('=== Smoke Test Suite Finished ===');
  });


  // inventory page
  describe('Inventory Page - Smoke', () => {

    it('Inventory page loads with correct title', () => {
      cy.url().should('include', '/inventory.html');
      cy.get('.title').should('contain', 'Products');
    });

    it('Shows a list of products', () => {
      cy.get('.inventory_list').should('be.visible');
      cy.get('.inventory_item').should('have.length.greaterThan', 0);
    });

    it('Can add a product to the cart and show badge = 1', () => {
      cy.get('#add-to-cart-sauce-labs-backpack').click();
      cy.get('.shopping_cart_badge').should('contain', '1');
    });

    it('Clicking on a product title opens the product detail page', () => {
      cy.get('.inventory_item_name').first().click();
      cy.url().should('include', 'inventory-item.html');
      cy.get('.inventory_details_name').should('be.visible');
    });

    it('Can change sorting in the dropdown', () => {
      cy.get('.product_sort_container').should('be.visible').select('za');
      cy.get('.product_sort_container').find('option:selected').should('have.value', 'za');
    });

  });

  // cart page
  describe('Cart Page - Smoke', () => {

    it('Cart shows an item added from inventory', () => {
      cy.get('#add-to-cart-sauce-labs-backpack').click();
      cy.get('.shopping_cart_link').click();

      cy.url().should('include', '/cart.html');
      cy.get('.cart_item').should('have.length.at.least', 1);
      cy.get('.inventory_item_name').first().should('contain', 'Sauce Labs Backpack');
    });

    it('Cart shows quantity label as 1', () => {
      cy.get('#add-to-cart-sauce-labs-backpack').click();
      cy.get('.shopping_cart_link').click();

      cy.get('.cart_quantity').first().should('contain', '1');
    });

    it('Can remove an item from the cart', () => {
      cy.get('#add-to-cart-sauce-labs-backpack').click();
      cy.get('.shopping_cart_link').click();

      cy.get('#remove-sauce-labs-backpack').click();
      cy.get('.cart_item').should('have.length', 0);
    });

    it('Continue Shopping button returns to inventory page', () => {
      cy.get('#add-to-cart-sauce-labs-backpack').click();
      cy.get('.shopping_cart_link').click();

      cy.get('#continue-shopping').click();
      cy.url().should('include', '/inventory.html');
      cy.get('.title').should('contain', 'Products');
    });

    it('Checkout button goes to Checkout Step One page', () => {
      cy.get('#add-to-cart-sauce-labs-backpack').click();
      cy.get('.shopping_cart_link').click();

      cy.get('#checkout').click();
      cy.url().should('include', '/checkout-step-one.html');
      cy.get('.title').should('contain', 'Checkout: Your Information');
    });

  });

  // checkout first step
  describe('Checkout Step One Page - Smoke', () => {

    const goToCheckoutStepOne = () => {
      cy.get('#add-to-cart-sauce-labs-backpack').click();
      cy.get('.shopping_cart_link').click();
      cy.get('#checkout').click();
      cy.url().should('include', '/checkout-step-one.html');
    };

    it('Checkout Step One loads with correct title and fields', () => {
      goToCheckoutStepOne();

      cy.get('.title').should('contain', 'Checkout: Your Information');
      cy.get('#first-name').should('be.visible');
      cy.get('#last-name').should('be.visible');
      cy.get('#postal-code').should('be.visible');
    });

    it('Shows error if all fields are empty', () => {
      goToCheckoutStepOne();

      cy.get('#continue').click();
      cy.get('h3').should('contain', 'Error');
    });

    it('Shows error if first name is missing', () => {
      goToCheckoutStepOne();

      cy.get('#last-name').type('User');
      cy.get('#postal-code').type('12345');
      cy.get('#continue').click();

      cy.get('h3').should('contain', 'Error');
    });

    it('Allows filling valid information and continues to overview', () => {
      goToCheckoutStepOne();

      cy.get('#first-name').type('Test');
      cy.get('#last-name').type('User');
      cy.get('#postal-code').type('12345');
      cy.get('#continue').click();

      cy.url().should('include', '/checkout-step-two.html');
      cy.get('.title').should('contain', 'Checkout: Overview');
    });

    it('Cancel button returns to cart page', () => {
      goToCheckoutStepOne();

      cy.get('#cancel').click();
      cy.url().should('include', '/cart.html');
      cy.get('.title').should('contain', 'Your Cart');
    });

  });

  // checkout step two
  describe('Checkout Overview Page - Smoke', () => {

    const goToCheckoutOverview = () => {
      cy.get('#add-to-cart-sauce-labs-backpack').click();
      cy.get('.shopping_cart_link').click();
      cy.get('#checkout').click();
      cy.get('#first-name').type('Test');
      cy.get('#last-name').type('User');
      cy.get('#postal-code').type('12345');
      cy.get('#continue').click();
      cy.url().should('include', '/checkout-step-two.html');
    };

    it('Overview page loads with title and at least one item', () => {
      goToCheckoutOverview();

      cy.get('.title').should('contain', 'Checkout: Overview');
      cy.get('.cart_item').should('have.length.at.least', 1);
    });

    it('Shows payment summary information', () => {
      goToCheckoutOverview();

      cy.get('.summary_info').should('be.visible');
    });

    it('Shows item total label', () => {
      goToCheckoutOverview();

      cy.get('.summary_subtotal_label').should('contain', 'Item total');
    });

    it('Cancel button returns to inventory page', () => {
      goToCheckoutOverview();

      cy.get('#cancel').click();
      cy.url().should('include', '/inventory.html');
      cy.get('.title').should('contain', 'Products');
    });

    it('Finish button goes to checkout complete page', () => {
      goToCheckoutOverview();

      cy.get('#finish').click();
      cy.url().should('include', '/checkout-complete.html');
      cy.get('.title').should('contain', 'Checkout: Complete!');
    });

  });

  // checkout full page
  describe('Checkout Complete Page - Smoke', () => {

    const completeOrder = () => {
      cy.get('#add-to-cart-sauce-labs-backpack').click();
      cy.get('.shopping_cart_link').click();
      cy.get('#checkout').click();
      cy.get('#first-name').type('Test');
      cy.get('#last-name').type('User');
      cy.get('#postal-code').type('12345');
      cy.get('#continue').click();
      cy.get('#finish').click();
      cy.url().should('include', '/checkout-complete.html');
    };

    it('Loads checkout complete page with correct URL', () => {
      completeOrder();
      cy.get('.title').should('contain', 'Checkout: Complete!');
    });

    it('Shows thank you header', () => {
      completeOrder();
      cy.get('.complete-header').should('contain', 'Thank you');
    });

    it('Shows complete text message', () => {
      completeOrder();
      cy.get('.complete-text').should('be.visible');
    });

    it('Shows Back Home button', () => {
      completeOrder();
      cy.get('#back-to-products').should('be.visible');
    });

    it('Back Home button returns to inventory and clears cart badge', () => {
      completeOrder();
      cy.get('#back-to-products').click();

      cy.url().should('include', '/inventory.html');
      cy.get('.title').should('contain', 'Products');
      cy.get('.shopping_cart_badge').should('not.exist');
    });

  });

});
