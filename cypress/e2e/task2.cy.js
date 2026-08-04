describe('Task 2. Garage UI tests with API post-condition', () => {
    let sid;
    const addedCars = [];

    after(() => {
        cy.log(addedCars);
        addedCars.forEach((id) => {
            cy.request({
                method: 'DELETE',
                url: `/api/cars/${id}`,
                headers: { Cookie: `sid=${sid}` },
            }).then((res) => {
                expect(res.status).to.eq(200);
                expect(res.body.status).to.eq('ok');
            });
        });
    });

    beforeEach(() => {
        cy.request({
            method: 'POST',
            url: '/api/auth/signin',
            body: {
                email: Cypress.env('login'),
                password: Cypress.env('password'),
            },
        }).then((res) => {
            sid = res.headers['set-cookie'][0].split(';')[0].split('=')[1];
        });

        cy.intercept('POST', '/api/cars').as('createCar');

        cy.visit('/panel/garage', {
            auth: { username: 'guest', password: 'welcome2qauto' },
        });

        cy.url().should('include', '/panel/garage');
    });

    it('Add Audi TT to Garage', () => {
        cy.contains('button.btn-primary', 'Add car').click();
        cy.get('#addCarBrand').select('Audi');
        cy.get('#addCarModel').select('TT');
        cy.get('#addCarMileage').type('100');
        cy.contains('.modal-footer button', 'Add').click();

        cy.wait('@createCar').then((interception) => {
            expect(interception.response.statusCode).to.eq(201);
            addedCars.push(interception.response.body.data.id);
        });

        cy.contains('Audi TT').should('be.visible');
    });

    it('Add BMW to Garage', () => {
        cy.contains('button.btn-primary', 'Add car').click();
        cy.get('#addCarBrand').select('BMW');
        cy.get('#addCarMileage').type('200');
        cy.contains('.modal-footer button', 'Add').click();

        cy.wait('@createCar').then((interception) => {
            expect(interception.response.statusCode).to.eq(201);
            addedCars.push(interception.response.body.data.id);
        });

        cy.contains('BMW').should('be.visible');
    });

    it('Add button is disabled when mileage is empty', () => {
        cy.contains('button.btn-primary', 'Add car').click();
        cy.get('#addCarBrand').select('Audi');
        cy.get('#addCarModel').select('A8');

        cy.contains('.modal-footer button', 'Add').should('be.disabled');
    });

    it('Car is not added when Cancel is clicked', () => {
        cy.contains('button.btn-primary', 'Add car').click();
        cy.get('#addCarBrand').select('Ford');
        cy.get('#addCarMileage').type('300');
        cy.contains('.modal-footer button', 'Cancel').click();

        cy.get('.modal-content').should('not.exist');
    });
});