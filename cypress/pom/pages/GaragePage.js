class GaragePage {
    get addCarButton() {
        return cy.contains('button.btn-primary', 'Add car');
    }

    get addFuelExpenseButton() {
        return cy.get('.car_add-expense').first();
    }

    openAddCarForm() {
        this.addCarButton.click();
        return this;
    }

    openAddExpenseForm() {
        this.addFuelExpenseButton.click();
        return this;
    }
}

export default new GaragePage();