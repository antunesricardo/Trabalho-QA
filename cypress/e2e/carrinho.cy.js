//cenario de teste
describe()('Carrinho e Compra', () => {

    beforeEach(() => {
        //executado antes de cada it
        cy.visit('https://www.saucedemo.com/');
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();
        cy.url().should('include', '/inventory.html');
    })
 
  // Adicionar produto no carrinho
    it('Adicionar produto no carrinho e validar', () => {
      
        // 4. Adicione um produto no carrinho
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        // Valide que o produto foi adicionado no carrinho
        // Validação 1: O ícone do carrinho deve mostrar 1 item
        cy.get('.shopping_cart_badge').should('have.text', '1');

        // Navegar para o carrinho
        cy.get('[data-test="shopping-cart-link"]').click();

        // Validação 2: O produto deve estar listado na página do carrinho
        cy.get('.inventory_item_name').should('have.text', 'Sauce Labs Backpack');
    });

    // Realizar compra de um produto
    it('Realizar compra de um produto e validar', () => {
       
        // Adicione um produto no carrinho
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        // Valide que o produto foi adicionado no carrinho (implícito ao prosseguir)
        cy.get('[data-test="shopping-cart-link"]').click();

        // Prossiga com o processo de compra do produto
        cy.get('[data-test="checkout"]').click();

        // Preencher informações do cliente
        cy.get('[data-test="firstName"]').type('Usuario');
        cy.get('[data-test="lastName"]').type('Teste');
        cy.get('[data-test="postalCode"]').type('12345');

        cy.get('[data-test="continue"]').click();

        // Finalizar a compra
        cy.get('[data-test="finish"]').click();

        // 7. Valide que a compra foi realizada com sucesso
        cy.get('.complete-header').should('have.text', 'Thank you for your order!');
    });
  });