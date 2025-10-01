///reference types="cypress"/>

describe('US-012-Funcionalidade : Cadastro de membros', () => {
  beforeEach(() => {
    cy.visit('/')
  });

  it('Deve fazer o cadastro de campos obrigatórios', () => {   
    var email = `carolina${Date.now()}@teste.com`
    cy.get('#signup-firstname').type('Caroline')
    cy.get('#signup-lastname').type('Giraldello')
    cy.get('#signup-email').type('carolina8@gmail.com')
    cy.get('#signup-phone').type('11999999999')
    cy.get('#signup-password').type('Teste!123')
    cy.get('#signup-button').click()
    cy.get('#signup-response').should('contain' , 'Cadastro realizado com sucesso!')
    })
})