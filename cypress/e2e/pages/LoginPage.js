// cypress/pages/LoginPage.js
class LoginPage {
elements = {
usernameInput: () => cy.get('[data-test="username"]'),
passwordInput: () => cy.get('[data-test="password"]'),
loginButton: () => cy.get('[data-test="login-button"]'),
errorMessage: () => cy.get('[data-test="error"]')
}
visit() {
cy.visit('https://www.saucedemo.com/');
}
login(username, password) {
this.elements.usernameInput().type(username);
this.elements.passwordInput().type(password);
this.elements.loginButton().click();
}
getErrorMessage() {
return this.elements.errorMessage();
}
}
export const loginPage=new(LoginPage)