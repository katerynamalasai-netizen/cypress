class HomePage {
    get signInButton() {
        return cy.get('.header_signin');
    }

    openSignInForm() {
        this.signInButton.click();
        return this;
    }
}

export default new HomePage();