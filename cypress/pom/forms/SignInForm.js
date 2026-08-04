class SignInForm {
    get emailInput() {
        return cy.get('#signinEmail');
    }

    get passwordInput() {
        return cy.get('#signinPassword');
    }

    get submitButton() {
        return cy.get('app-signin-modal .btn-primary');
    }

    typeEmail(email) {
        this.emailInput.type(email);
        return this;
    }

    typePassword(password) {
        this.passwordInput.type(password);
        return this;
    }

    submit() {
        this.submitButton.click();
        return this;
    }

    login(email, password) {
        this.typeEmail(email);
        this.typePassword(password);
        this.submit();
        return this;
    }
}

export default new SignInForm();