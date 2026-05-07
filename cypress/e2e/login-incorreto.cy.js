describe('Pagina de login', () => {

    beforeEach(() => {
        cy.visit('https://adopet-frontend-cypress.vercel.app/');
        cy.get('[data-test="login-button"]').click();
    });

    it('Deve preencher os campos incorretamente e exibir uma mensagem de erro', () => {

        cy.get('[data-test="input-loginEmail"]')
          .type('yasmin.fernandes97@');

        cy.get('[data-test="input-loginPassword"]')
          .type('Yax93');

        cy.get('[data-test="submit-button"]')
          .click();

        cy.contains('Por favor, verifique o email digitado')
          .should('be.visible');

        cy.contains('A senha deve conter pelo menos uma letra maiúscula, um número e ter entre 6 e 15 caracteres')
          .should('be.visible');

    });

});