describe("Testing login", () => {
    it('Login successfully', () => {
        // Elementos data test é uma boa pratica de programação para automação de testes.
        // Arrange 
        cy.visit("https://www.saucedemo.com/");

        // Act
        cy.get('[data-test="username"]').type("standard_user");
        cy.get('[data-test="password"]').type("secret_sauce");

        // Assert 
        cy.get('[data-test="login-button"]').click();
       
        cy.url().should('eq', 'https://www.saucedemo.com/inventory.html')

    });

    
})