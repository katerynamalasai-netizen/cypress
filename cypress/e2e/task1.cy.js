describe('Header and Footer elements', () => {
    beforeEach(() => {
        cy.visit('/', {
            auth: {
                username: Cypress.env('username'),
                password: Cypress.env('password'),
            },
        });
    });

    it('should contain three navigation items in the header', () => {
        cy.get('.header_nav').children().should('have.length', 3);
    });

    it('should display Guest log in and Sign In buttons in the header', () => {
        cy.get('.header_right').within(() => {
            cy.contains('Guest log in').should('be.visible');
            cy.get('.header_signin').contains('Sign In').should('be.visible');
        });
    });

    it('should display five social media icons in the footer', () => {
        cy.get('.contacts_socials').within(() => {
            cy.get('.socials_link').should('have.length', 5);
        });
    });

    it('should display the YouTube icon as the third social link', () => {
        cy.get('.contacts_socials .socials_link').eq(2).should('be.visible');
    });

    it('should display the first and last social icons in the footer', () => {
        cy.get('.contacts_socials .socials_link').first().should('be.visible');
        cy.get('.contacts_socials .socials_link').last().should('be.visible');
    });

    it('should confirm the Home link belongs to the header navigation', () => {
        cy.contains('a', 'Home').parent().should('have.class', 'header_nav');
    });
});