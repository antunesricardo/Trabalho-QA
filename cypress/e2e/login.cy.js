//cenario de teste
describe()('Login', () => {

    beforeEach(() => {
        //executado antes de cada it
        cy.visit('https://www.saucedemo.com/')
    })
 
        //caso de teste 1
    it('validar login correto', () => {


        //act
        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        //assert
        cy.url().should('include', '/inventory.html');
    
    })

        //caso de teste 2
    it('Validar login incorreto', () => {


       //act
        cy.get('[data-test="username"]').type('usuario_inexistente');
        cy.get('[data-test="password"]').type('senha_errada');
        cy.get('[data-test="login-button"]').click();

        //assert
        cy.get('[data-test="error"]').should('be.visible');
       
    
    })

    it('deslogar', () => {


       //act
        cy.get('data-test=logout-button').click();

        //assert
        cy.url().should('eq', 'https://www.saucedemo.com/');

    
    })

  });