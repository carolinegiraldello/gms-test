///reference types="cypress"/>

describe('US-012-Funcionalidade: Cadastro de membros', () => {
  beforeEach(() => {
    cy.visit('/')
  });

  it('Deve fazer o cadastro de campos obrigatórios', () => {   
    var email = `carolina${Date.now()}@teste.com`
    cy.preenchercadastro('Carolina', 'Giraldello', email, '11999999999', 'Teste@123')
    cy.get('#signup-response').should('contain' , 'Cadastro realizado com sucesso!')
  })

  it('Deve validar mensagem de erro com o campo nome inválido', () => {
    cy.preenchercadastro('Carolina123', 'Giraldello', 'carolina@teste.com', '11999999999', 'Teste@123')
    cy.get('#signup-response').should('contain' , 'Nome deve conter apenas caracteres alfabéticos')
  });

  it('Deve validar mensagem de erro com o campo sobrenome inválido', () => {
    cy.preenchercadastro('Carolina', 'Giraldello123', 'carolina@teste.com', '11999999999', 'Teste@123')
    cy.get('#signup-response').should('contain' , 'Sobrenome deve conter apenas caracteres alfabéticos')
  })

  it('Deve validar mensagem de erro com o campo email inválido', () => {
    cy.preenchercadastro('Carolina', 'Giraldello', 'carolinateste.com', '11999999999', 'Teste@123')
    cy.get('#signup-response').should('contain' , 'E-mail deve ser um email válido')
  })

  it('Deve validar mensagem de erro com o campo telefone inválido', () => {
    cy.preenchercadastro('Carolina', 'Giraldello', 'carolina@teste.com', '1199999abc', 'Teste@123')
    cy.get('#signup-response').should('contain' , 'Telefone deve conter apenas números')
  })

  it('Deve validar mensagem de erro com o campo senha inválido', () => {
    cy.preenchercadastro('Carolina', 'Giraldello', 'carolina@teste.com', '11999999999', 'carol')
    cy.get('#signup-response').should('contain' , 'Senha deve ter pelo menos 8 caracteres, incluir uma letra maiúscula, um número e um caractere especial (!@#$&*)')
  })

  it('Deve validar mensagem de erro ao tentar cadastrar um email já existente', () => {
    cy.preenchercadastro('Carolina', 'Giraldello', 'carolina@teste.com', '11999999999', 'Teste@123')
    cy.get('#signup-response').should('contain' , 'Este email já está cadastrado.')
  })

});
