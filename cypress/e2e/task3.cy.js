describe('Task 3. Profile name interception', () => {

    beforeEach(() => {
        cy.visit('/', {
            auth: { username: 'guest', password: 'welcome2qauto' },
        });

        cy.get('.header_signin').click();
        cy.get('#signinEmail').type(Cypress.env('login'));
        cy.get('#signinPassword').type(Cypress.env('password'));
        cy.get('app-signin-modal .btn-primary').click();

        cy.url().should('include', '/panel/garage');
    });

    it('Profile name is replaced with Odysseus KingOfIthaca', () => {
        cy.intercept('GET', '/api/users/profile', (req) => {
            req.continue((res) => {
                res.body.data.name = 'Odysseus';
                res.body.data.lastName = 'KingOfIthaca';
            });
        }).as('getProfile');

        cy.get('.sidebar_btn.-profile').click();

        cy.wait('@getProfile');

        cy.contains('Odysseus KingOfIthaca').should('be.visible');
    });
});