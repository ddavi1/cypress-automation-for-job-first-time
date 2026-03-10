describe('Add product', () => {

    const login = () => {
        cy.visit("https://www.saucedemo.com/");
        cy.get('[data-test="username"]').type("standard_user");
        cy.get('[data-test="password"]').type("secret_sauce");
        cy.get('[data-test="login-button"]').click();
        cy.url().should('include', '/inventory.html');
    };

    // executa antes de tudo
    beforeEach(() => {
        login();
    });

    it('Add product in car sucess', () => {
     
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        cy.get('[data-test="shopping-cart-badge"]')
            .should("be.visible")
            .and("have.text", '1');

        cy.get('[data-test="shopping-cart-link"]').click();
        cy.contains("Sauce Labs Backpack").should("be.visible");
    });

    it('remove product', () => {
       
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        
        
        cy.get('[data-test="shopping-cart-link"]').click();
        cy.contains("Sauce Labs Backpack").should("be.visible");

       
        cy.get('[data-test="remove-sauce-labs-backpack"]').click();

       
        cy.contains("Continue Shopping").should("be.visible");
        cy.contains("Checkout").should("be.visible");
        cy.get('[data-test="remove-sauce-labs-backpack"]').should('not.exist');
    });
});