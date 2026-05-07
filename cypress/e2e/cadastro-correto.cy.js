describe('Pagina de cadastro', () => {
  it('Deve preencher os campos do formulario corretamente para cadastrar um novo usuário', () => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/')
    cy.get('[data-test="register-button"]').click();
    cy.get('[data-test="input-name"]').type('Yasmin Helena');
    cy.get('[data-test="input-email').type('yasmin.fernandes97@hotmail.com');
    cy.get('[data-test="input-password').type('Yas7788');
    cy.get('[data-test="input-confirm-password"]').type('Yas7788');
    cy.get('[data-test="submit-button"]').click();
    
  })
})