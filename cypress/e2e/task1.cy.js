describe('Task 1. Garage API tests', () => {
    let sid;
    const createdCarIds = [];

    before(() => {
        cy.request({
            method: 'POST',
            url: '/api/auth/signin',
            body: {
                email: Cypress.env('login'),
                password: Cypress.env('password'),
            },
        }).then((res) => {
            expect(res.status).to.eq(200);
            sid = res.headers['set-cookie'][0].split(';')[0].split('=')[1];
        });
    });

    after(() => {
        createdCarIds.forEach((id) => {
            cy.request({
                method: 'DELETE',
                url: `/api/cars/${id}`,
                headers: { Cookie: `sid=${sid}` },
                failOnStatusCode: false,
            });
        });
    });

    it('GET /cars/brands returns list of car brands', () => {
        cy.request({
            method: 'GET',
            url: '/api/cars/brands',
            headers: { Cookie: `sid=${sid}` },
        }).then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body.status).to.eq('ok');
            expect(res.body.data).to.be.an('array');
            expect(res.body.data.length).to.be.greaterThan(0);
        });
    });

    it('POST /cars creates a new car', () => {
        cy.request({
            method: 'POST',
            url: '/api/cars',
            headers: { Cookie: `sid=${sid}` },
            body: {
                carBrandId: 1,
                carModelId: 1,
                mileage: 100,
            },
        }).then((res) => {
            expect(res.status).to.eq(201);
            expect(res.body.status).to.eq('ok');
            expect(res.body.data.brand).to.eq('Audi');
            expect(res.body.data.model).to.eq('TT');
            expect(res.body.data.mileage).to.eq(100);

            createdCarIds.push(res.body.data.id);
        });
    });

    it('GET /cars returns the created car in the list', () => {
        cy.request({
            method: 'GET',
            url: '/api/cars',
            headers: { Cookie: `sid=${sid}` },
        }).then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body.data).to.be.an('array');

            const car = res.body.data.find((item) => item.id === createdCarIds[0]);

            expect(car).to.not.be.undefined;
            expect(car.brand).to.eq('Audi');
            expect(car.model).to.eq('TT');
        });
    });

    it('PUT /cars/{id} updates the car mileage', () => {
        cy.request({
            method: 'PUT',
            url: `/api/cars/${createdCarIds[0]}`,
            headers: { Cookie: `sid=${sid}` },
            body: {
                carBrandId: 1,
                carModelId: 1,
                mileage: 500,
            },
        }).then((res) => {
            expect(res.status).to.eq(200);
            expect(res.body.status).to.eq('ok');
            expect(res.body.data.id).to.eq(createdCarIds[0]);
            expect(res.body.data.mileage).to.eq(500);
        });
    });

    it('DELETE /cars/{id} removes the car', () => {
        cy.request({
            method: 'POST',
            url: '/api/cars',
            headers: { Cookie: `sid=${sid}` },
            body: {
                carBrandId: 2,
                carModelId: 6,
                mileage: 200,
            },
        }).then((createRes) => {
            const carId = createRes.body.data.id;

            cy.request({
                method: 'DELETE',
                url: `/api/cars/${carId}`,
                headers: { Cookie: `sid=${sid}` },
            }).then((deleteRes) => {
                expect(deleteRes.status).to.eq(200);
                expect(deleteRes.body.status).to.eq('ok');
            });

            cy.request({
                method: 'GET',
                url: `/api/cars/${carId}`,
                headers: { Cookie: `sid=${sid}` },
                failOnStatusCode: false,
            }).then((getRes) => {
                expect(getRes.status).to.eq(404);
            });
        });
    });

    it('POST /cars with non-existing brand returns an error', () => {
        cy.request({
            method: 'POST',
            url: '/api/cars',
            headers: { Cookie: `sid=${sid}` },
            body: {
                carBrandId: 999,
                carModelId: 1,
                mileage: 100,
            },
            failOnStatusCode: false,
        }).then((res) => {
            expect(res.status).to.be.oneOf([400, 404]);
            expect(res.body.status).to.eq('error');
        });
    });
});