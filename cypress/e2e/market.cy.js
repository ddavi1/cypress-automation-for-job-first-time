describe('Add product', () => {
    it('Add product in car sucess', () => {

        // Arrange (Organizar/Preparar)
        cy.visit("https://www.saucedemo.com/");

        
        // Act (Agir)
        cy.get('[data-test="username"]').type("standard_user");
        cy.get('[data-test="password"]').type("secret_sauce");

       
        // Assert (Verificar)
        cy.get('[data-test="login-button"]').click();
       
        cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();


    
        cy.get('[data-test="shopping-cart-badge"]')
            .should("be.visible").and("have.text", '1');

         cy.get('[data-test="shopping-cart-link"]').click();
         cy.contains("Sauce Labs Backpack")
            .should("be.visible")


    });
});