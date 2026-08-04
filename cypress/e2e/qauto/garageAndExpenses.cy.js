import HomePage from '../../pom/pages/HomePage';
import SignInForm from '../../pom/forms/SignInForm';
import GaragePage from '../../pom/pages/GaragePage';
import AddCarForm from '../../pom/forms/AddCarForm';
import AddExpenseForm from '../../pom/forms/AddExpenseForm';

function deleteAllCars() {
    cy.getCookie('sid').then((cookie) => {
        cy.request({
            method: 'GET',
            url: '/api/cars',
            headers: { Cookie: `sid=${cookie.value}` },
        }).then((res) => {
            const cars = res.body.data || res.body;
            cars.forEach((car) => {
                cy.request({
                    method: 'DELETE',
                    url: `/api/cars/${car.id}`,
                    headers: { Cookie: `sid=${cookie.value}` },
                });
            });
        });
    });
}

describe('Garage and fuel expenses', () => {

    after(() => {
        deleteAllCars();
    });

    beforeEach(() => {
        cy.clearCookies();
        cy.clearLocalStorage();
        cy.visit('/', {
            auth: { username: 'guest', password: 'welcome2qauto' },
        });
        HomePage.openSignInForm();
        SignInForm.login(Cypress.env('login'), Cypress.env('password'));

        cy.url().should('include', '/panel/garage');
    });

    describe('Add car form validation', () => {

        it('Add button is disabled by default', () => {
            GaragePage.openAddCarForm();
            AddCarForm.addButton.should('be.disabled');
        });

        it('Add button is disabled when mileage is empty', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('A8');
            AddCarForm.addButton.should('be.disabled');
        });

        it('Add button is disabled with negative mileage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('A8').typeMileage('-5');
            AddCarForm.addButton.should('be.disabled');
        });

        it('Add button is enabled when all fields are filled', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('A8').typeMileage('10');
            AddCarForm.addButton.should('not.be.disabled');
        });

        it('Car is not added when Cancel is clicked', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('A8').typeMileage('20');
            AddCarForm.cancelButton.click();

            cy.get('.modal-content').should('not.exist');
        });

        it('Modal is closed after adding a car', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('A8').typeMileage('10');
            AddCarForm.submit();

            cy.get('.modal-content').should('not.exist');
        });
    });

    describe('Add cars', () => {

        it('Add Audi TT to Garage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('TT').typeMileage('10');
            AddCarForm.submit();

            cy.contains('Audi TT').should('be.visible');
        });

        it('Add Audi R8 to Garage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('R8').typeMileage('15');
            AddCarForm.submit();

            cy.contains('Audi R8').should('be.visible');
        });

        it('Add Audi A8 to Garage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('A8').typeMileage('30');
            AddCarForm.submit();

            cy.contains('Audi A8').should('be.visible');
        });

        it('Add BMW to Garage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('BMW').typeMileage('35');
            AddCarForm.submit();

            cy.contains('BMW').should('be.visible');
        });

        it('Add Ford to Garage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Ford').typeMileage('40');
            AddCarForm.submit();

            cy.contains('Ford').should('be.visible');
        });

        it('Add Porsche to Garage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Porsche').typeMileage('45');
            AddCarForm.submit();

            cy.contains('Porsche').should('be.visible');
        });

        it('Add Fiat to Garage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Fiat').typeMileage('50');
            AddCarForm.submit();

            cy.contains('Fiat').should('be.visible');
        });

        it('Car mileage is displayed in Garage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('TT').typeMileage('123');
            AddCarForm.submit();

            cy.contains('.car', 'Audi TT')
                .find('.update-mileage-form_input')
                .should('have.value', '123');
        });

        it('Add two cars to Garage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('TT').typeMileage('10');
            AddCarForm.submit();
            cy.contains('Audi TT').should('be.visible');

            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('BMW').typeMileage('20');
            AddCarForm.submit();
            cy.contains('BMW').should('be.visible');

            cy.get('.car_add-expense').should('have.length.at.least', 2);
        });

        it('Add three cars to Garage', () => {
            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('TT').typeMileage('10');
            AddCarForm.submit();
            cy.contains('Audi TT').should('be.visible');

            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('BMW').typeMileage('20');
            AddCarForm.submit();

            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Ford').typeMileage('30');
            AddCarForm.submit();

            cy.get('.car_add-expense').should('have.length.at.least', 3);
        });
    });

    describe('Add fuel expense', () => {

        beforeEach(() => {
            deleteAllCars();

            GaragePage.openAddCarForm();
            AddCarForm.selectBrand('Audi').selectModel('A8').typeMileage('10');
            AddCarForm.submit();
            cy.contains('Audi A8').should('be.visible');
        });

        it('Add button is disabled by default', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.addButton.should('be.disabled');
        });

        it('Add button is disabled when liters and total cost are empty', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.typeMileage('50');
            AddExpenseForm.addButton.should('be.disabled');
        });

        it('Add button is disabled with negative liters', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.typeMileage('50').typeLiters('-10').typeTotalCost('50');
            AddExpenseForm.addButton.should('be.disabled');
        });

        it('Add button is disabled with negative total cost', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.typeMileage('50').typeLiters('40').typeTotalCost('-20');
            AddExpenseForm.addButton.should('be.disabled');
        });

        it('Add button is enabled when all fields are filled', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.typeMileage('50').typeLiters('40').typeTotalCost('50');
            AddExpenseForm.addButton.should('not.be.disabled');
        });

        it('Selected vehicle is displayed in the form', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.carSelect.should('contain', 'Audi A8');
        });

        it('Expense is not added when Cancel is clicked', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.typeMileage('50').typeLiters('40').typeTotalCost('50');
            AddExpenseForm.cancelButton.click();

            cy.get('.modal-content').should('not.exist');
        });

        it('Validation error is shown when expense mileage is not greater than car mileage', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.typeMileage('1').typeLiters('40').typeTotalCost('50');
            AddExpenseForm.addButton.should('not.be.disabled');
            AddExpenseForm.submit();

            cy.contains('must not be less or equal to car initial mileage').should('be.visible');
        });

        it('Add fuel expense to Audi A8', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.typeMileage('50').typeLiters('40').typeTotalCost('50');
            AddExpenseForm.submit();

            cy.contains('40').should('be.visible');
        });

        it('Expense details are displayed in the table', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.typeMileage('75').typeLiters('35').typeTotalCost('45');
            AddExpenseForm.submit();

            cy.get('table tbody tr').last().within(() => {
                cy.contains('75').should('be.visible');
                cy.contains('35L').should('be.visible');
                cy.contains('45').should('be.visible');
            });
        });

        it('Add two fuel expenses to the same car', () => {
            GaragePage.addFuelExpenseButton.last().click();
            AddExpenseForm.typeMileage('50').typeLiters('40').typeTotalCost('50');
            AddExpenseForm.submit();

            cy.contains('Add an expense').click();
            AddExpenseForm.typeMileage('100').typeLiters('30').typeTotalCost('60');
            AddExpenseForm.submit();

            cy.get('table tbody tr').should('have.length', 2);
        });
    });
});