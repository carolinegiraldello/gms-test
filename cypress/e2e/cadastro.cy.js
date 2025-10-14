///reference types="cypress"/>

const { date } = require("joi");

describe('US-012-Funcionalidade: Cadastro de membros', () => {
  beforeEach(() => {
    cy.visit('/')
  });

  it('Deve fazer o cadastro de campos obrigatórios', () => {   
    var email = `carolina${Date.now()}@teste.com`
    cy.preenchercadastro('Carolina', 'Giraldello', email, '11999999999', 'Teste@123')
    cy.get('#signup-response').should('contain' , 'Cadastro realizado com sucesso!')
  })

  it.only('Deve validar mensagem de erro com o campo nome inválido', () => {
    cy.preenchercadastro('Carolina', 'Giraldello', 'carolina@teste.com', '11999999999', 'Teste@123')
    cy.get('#signup-response').should('contain' , 'Nome deve conter apenas caracteres alfabéticos')
  });
})
