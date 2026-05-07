describe('Pagina de login', () => {
    beforeEach(() => {
        cy.visit('https://adopet-frontend-cypress.vercel.app/');
        cy.get('[data-test="login-button"]').click();
    })
    it('Deve preencher os campos de login corretamente e autenticar o usuário na página', () => {
        cy.get('[data-test="input-loginEmail"]').type('yasmin.fernandes97@hotmail.com');
        cy.get('[data-test="input-loginPassword"]').type('Yas7788');
        cy.get('[data-test="submit-button"]').click();

    })
})