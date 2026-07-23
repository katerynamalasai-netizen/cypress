describe('Registration', () => {
    beforeEach(() => {
        cy.visit('/', {
            auth: {
                username: Cypress.env('username'),
                password: Cypress.env('password'),
            },
        });
        cy.contains('Sign up').click();
    });

    it('should show required errors for all empty fields', () => {
        // fact: Name required; should be: Name is required
        cy.get('#signupName').focus();
        cy.get('#signupName').blur();
        cy.contains('Name is required').should('be.visible');
        cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');

        cy.get('#signupLastName').focus();
        cy.get('#signupLastName').blur();
        cy.contains('Last name is required').should('be.visible');
        cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');

        cy.get('#signupEmail').focus();
        cy.get('#signupEmail').blur();
        cy.contains('Email required').should('be.visible');
        cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');

        cy.get('#signupPassword').focus();
        cy.get('#signupPassword').blur();
        cy.contains('Password required').should('be.visible');
        cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');

        cy.get('#signupRepeatPassword').focus();
        cy.get('#signupRepeatPassword').blur();
        cy.contains('Re-enter password required').should('be.visible');
        cy.get('#signupRepeatPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
    });

    it('should show all errors when every field is visited', () => {
        cy.get('#signupName').type('a');
        cy.get('#signupLastName').click();
        cy.get('#signupEmail').click();
        cy.get('#signupPassword').click();
        cy.get('#signupRepeatPassword').click();
        cy.get('#signupName').click();

        cy.contains('Name is invalid').should('not.exist');
        cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
        // fact: Last name required; should be: Last name is required
        cy.contains('Last name is required').should('be.visible');
        cy.contains('Email required').should('be.visible');
        cy.contains('Password required').should('be.visible');
        cy.contains('Re-enter password required').should('be.visible');
        cy.contains('button', 'Register').should('be.disabled');
    });

    it('should show errors only for visited fields', () => {
        cy.get('#signupName').click();
        cy.get('#signupLastName').click();
        cy.get('#signupEmail').click();

        // fact: Name required; should be: Name is required
        cy.contains('Name is required').should('be.visible');
        cy.contains('Last name is required').should('be.visible');
        cy.contains('Password required').should('not.exist');
        cy.contains('Re-enter password required').should('not.exist');
    });

    it('should show errors for all fields except the last one', () => {
        cy.get('#signupName').click();
        cy.get('#signupLastName').click();
        cy.get('#signupEmail').click();
        cy.get('#signupPassword').click();
        cy.get('#signupName').click();

        // fact: Name required; should be: Name is required
        cy.contains('Name is required').should('be.visible');
        cy.contains('Last name is required').should('be.visible');
        cy.contains('Email required').should('be.visible');
        cy.contains('Password required').should('be.visible');
        cy.contains('Re-enter password required').should('not.exist');
    });

    describe('Registration text', () => {
        it('should display Registration title', () => {
            cy.contains('h4', 'Registration').should('be.visible');
        });
    });

    describe('Name field', () => {
        // fact: Name required; should be: Name is required
        it('should show required error for empty field', () => {
            cy.get('#signupName').click();
            cy.get('#signupLastName').click();
            cy.contains('Name is required').should('be.visible');
        });

        it('should show invalid error for wrong data', () => {
            cy.get('#signupName').type('kate@!');
            cy.get('#signupLastName').click();
            cy.contains('Name is invalid').should('be.visible');
        });

        it('should show length error for too short name', () => {
            cy.get('#signupName').type('k');
            cy.get('#signupLastName').click();
            cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
            cy.contains('Name is invalid').should('not.exist');
        });

        it('should show length error for too long name', () => {
            cy.get('#signupName').type('katekatekatekatekatekate');
            cy.get('#signupLastName').click();
            cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
            cy.contains('Name is invalid').should('not.exist');
        });

        // fact: spaces are not trimmed and the value is treated as invalid; should be: trimmed to "kate"
        it('should trim spaces around name', () => {
            cy.get('#signupName').type('  kate  ');
            cy.get('#signupLastName').click();
            cy.contains('Name is invalid').should('not.exist');
            cy.contains('Name has to be from 2 to 20 characters long').should('not.exist');
        });

        it('should type, clear and retype name', () => {
            cy.get('#signupName').type('heyhey');
            cy.get('#signupName').clear();
            cy.get('#signupName').type('kate');
            cy.get('#signupName').should('have.value', 'kate');
        });

        it('should accept valid name', () => {
            cy.get('#signupName').type('kate').should('have.value', 'kate');
        });
    });

    describe('Last name field', () => {
        // fact: Last name required; should be: Last name is required
        it('should show required error for empty field', () => {
            cy.get('#signupLastName').click();
            cy.get('#signupName').click();
            cy.contains('Last name is required').should('be.visible');
        });

        it('should show invalid error for wrong data', () => {
            cy.get('#signupLastName').type('katroccini@!');
            cy.get('#signupName').click();
            cy.contains('Last name is invalid').should('be.visible');
        });

        it('should show length error for too short last name', () => {
            cy.get('#signupLastName').type('k');
            cy.get('#signupName').click();
            cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');
            cy.contains('Last name is invalid').should('not.exist');
        });

        it('should show length error for too long last name', () => {
            cy.get('#signupLastName').type('katroccinikatroccinikate');
            cy.get('#signupName').click();
            cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');
            cy.contains('Last name is invalid').should('not.exist');
        });

        // fact: trim is not applied, same issue as in the name field
        it('should trim spaces around last name', () => {
            cy.get('#signupLastName').type('  katroccini  ');
            cy.get('#signupName').click();
            cy.contains('Last name is invalid').should('not.exist');
            cy.contains('Last name has to be from 2 to 20 characters long').should('not.exist');
        });

        it('should type, clear and retype last name', () => {
            cy.get('#signupLastName').type('heyhey');
            cy.get('#signupLastName').clear();
            cy.get('#signupLastName').type('katroccini');
            cy.get('#signupLastName').should('have.value', 'katroccini');
        });

        it('should accept valid last name', () => {
            cy.get('#signupLastName').type('katroccini').should('have.value', 'katroccini');
        });
    });

    describe('Email field', () => {
        it('should show required error for empty field', () => {
            cy.get('#signupEmail').click();
            cy.get('#signupName').click();
            cy.contains('Email required').should('be.visible');
        });

        it('should show incorrect error for email without @', () => {
            cy.get('#signupEmail').type('julytest');
            cy.get('#signupName').click();
            cy.contains('Email is incorrect').should('be.visible');
        });

        it('should show incorrect error for email without domain', () => {
            cy.get('#signupEmail').type('julytest@');
            cy.get('#signupName').click();
            cy.contains('Email is incorrect').should('be.visible');
        });

        it('should accept valid email', () => {
            const uniqueEmail = `katerynamalasai+test${Date.now()}@gmail.com`;
            cy.get('#signupEmail').type(uniqueEmail);
            cy.get('#signupName').click();
            cy.contains('Email is incorrect').should('not.exist');
        });
    });

    describe('Password field', () => {
        it('should show required error for empty field', () => {
            cy.get('#signupPassword').click();
            cy.get('#signupName').click();
            cy.contains('Password required').should('be.visible');
        });

        it('should show validation error for too short password', () => {
            cy.get('#signupPassword').type('Flow1', { sensitive: true });
            cy.get('#signupName').click();
            cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible');
        });

        it('should show validation error for password without capital letter', () => {
            cy.get('#signupPassword').type('flower123', { sensitive: true });
            cy.get('#signupName').click();
            cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible');
        });

        it('should show validation error for password without number', () => {
            cy.get('#signupPassword').type('Flowerflower', { sensitive: true });
            cy.get('#signupName').click();
            cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible');
        });

        it('should accept valid password', () => {
            cy.get('#signupPassword').type('Flower123', { sensitive: true });
            cy.get('#signupName').click();
            cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('not.exist');
        });
    });

    describe('Re-enter password field', () => {
        it('should show required error for empty field', () => {
            cy.get('#signupRepeatPassword').click();
            cy.get('#signupName').click();
            cy.contains('Re-enter password required').should('be.visible');
        });

        it('should show error when passwords do not match', () => {
            cy.get('#signupPassword').type('Flower123', { sensitive: true });
            cy.get('#signupRepeatPassword').type('Flower321', { sensitive: true });
            cy.get('#signupName').click();
            cy.contains('Passwords do not match').should('be.visible');
        });

        it('should accept matching passwords', () => {
            cy.get('#signupPassword').type('Flower123', { sensitive: true });
            cy.get('#signupRepeatPassword').type('Flower123', { sensitive: true });
            cy.get('#signupName').click();
            cy.contains('Passwords do not match').should('not.exist');
        });
    });

    describe('Register button', () => {
        it('should be disabled with wrong data', () => {
            cy.get('#signupName').type('k');
            cy.contains('button', 'Register').should('be.disabled');
        });

        it('should create a new user with valid data', () => {
            const uniqueEmail = `katerynamalasai+julytest${Date.now()}@gmail.com`;
            cy.get('#signupName').type('Kate');
            cy.get('#signupLastName').type('Katroccini');
            cy.get('#signupEmail').type(uniqueEmail);
            cy.get('#signupPassword').type('Flower123', { sensitive: true });
            cy.get('#signupRepeatPassword').type('Flower123', { sensitive: true });
            cy.contains('button', 'Register').click();
            cy.url().should('include', '/panel/garage');
        });
    });
});