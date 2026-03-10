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

   /* it.only('Testing login error in login and password', () => {
    // 1. Sempre visite a página ou use um beforeEach
    cy.visit("https://www.saucedemo.com/");

    cy.get('[data-test="username"]').type("locked_out_user"); // O usuário bloqueado gera essa frase específica
    cy.get('[data-test="password"]').type("secret_sauce");

    cy.get('[data-test="login-button"]').click();

    // 2. Use o seletor 'error' para validar o texto
    // 3. Corrigido o fechamento do colchete ]
    cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain.text', 'Epic sadface: Sorry, this user has been locked out.');

        cy.url().should('eq' ,'https://www.saucedemo.com/')
    }); 

    shift + alt + a 
 */
    
})