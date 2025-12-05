// cypress/e2e/loginTest.cy.js
import { loginPage } from './pages/LoginPage';
describe('SauceDemo Login Tests', () => {
beforeEach(() => {
loginPage.visit();
});
it('should login successfully with valid credentials', ()=> {
loginPage.login('standard_user', 'secret_sauce');
cy.url().should('include', '/inventory.html');
});
it('should show error with invalid credentials', () => {
loginPage.login('invalid_user', 'wrong_pass');
loginPage.getErrorMessage()
.should('contain.text', 'Username and password donot match');
});
});