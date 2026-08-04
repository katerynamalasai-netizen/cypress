class AddExpenseForm {
    get carSelect() {
        return cy.get('#addExpenseCar');
    }

    get mileageInput() {
        return cy.get('#addExpenseMileage');
    }

    get litersInput() {
        return cy.get('#addExpenseLiters');
    }

    get totalCostInput() {
        return cy.get('#addExpenseTotalCost');
    }

    get addButton() {
        return cy.contains('.modal-footer button', 'Add');
    }

    get cancelButton() {
        return cy.contains('.modal-footer button', 'Cancel');
    }

    selectCar(carName) {
        this.carSelect.select(carName);
        return this;
    }

    typeMileage(mileage) {
        this.mileageInput.clear().type(mileage);
        return this;
    }

    typeLiters(liters) {
        this.litersInput.clear().type(liters);
        return this;
    }

    typeTotalCost(cost) {
        this.totalCostInput.clear().type(cost);
        return this;
    }

    submit() {
        this.addButton.click();
        return this;
    }
}

export default new AddExpenseForm();