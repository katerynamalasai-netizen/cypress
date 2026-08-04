class AddCarForm {
    get brandSelect() {
        return cy.get('#addCarBrand');
    }

    get modelSelect() {
        return cy.get('#addCarModel');
    }

    get mileageInput() {
        return cy.get('#addCarMileage');
    }

    get addButton() {
        return cy.contains('.modal-footer button', 'Add');
    }

    get cancelButton() {
        return cy.contains('.modal-footer button', 'Cancel');
    }

    selectBrand(brandName) {
        this.brandSelect.select(brandName);
        return this;
    }

    selectModel(modelName) {
        this.modelSelect.select(modelName);
        return this;
    }

    typeMileage(mileage) {
        this.mileageInput.type(mileage);
        return this;
    }

    submit() {
        this.addButton.click();
        return this;
    }
}

export default new AddCarForm();