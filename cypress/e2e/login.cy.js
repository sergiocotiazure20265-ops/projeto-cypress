//Caso de teste - Tela de login
describe('Tela de login - Estoque de produtos.', () => {

  //Setup para cada cenário de teste
  beforeEach(() => {
    //Acessar a página de login do sistema
    cy.visit('https://sergiocotiazure20265-ops.github.io/produtos-cypress-site/index.html')
  });

  //Cenário de teste
  it('Deve carregar a tela de login com sucesso', () => {
    
    //Verificar se a página está exibindo os elementos abaixo:
    cy.contains('BlueStock').should('be.visible')
    cy.contains('Controle inteligente de produtos').should('be.visible')
    cy.contains('Entrar no sistema').should('be.visible')
    cy.contains('E-mail').should('be.visible')
    cy.contains('Senha').should('be.visible')
    cy.contains('Entrar').should('be.visible')

    cy.screenshot('login/deve-carregar-a-tela-de-login-com-sucesso', {
      overwrite: true
    })
  })

  //Cenário de teste
  it('Deve realizar login com usuário válido', () => {
    
    //Preencher o campo email
    cy.get('#emailLogin').type('admin@bluestock.com')

    //Preencher o campo senha
    cy.get('#senhaLogin').type('Admin@123')

    //Clicar no botão 'Entrar'
    cy.get('#btnEntrar').click()

    //Asserção de teste (Resultado obtido X resultado esperado)
    //Verificar se o sistema redirecionou para a página de produtos
    cy.url().should('include', 'produtos.html')

    cy.screenshot('login/deve-realizar-login-com-usuario-valido', {
      overwrite: true
    })

  })

  //Cenário de teste
  it('Deve validar campos obrigatórios ao tentar entrar sem preencher dados', () => {
    
    //Clicar no botão 'Entrar'
    cy.get('#btnEntrar').click()

    //Verificar se o campo email da página
    //está exibindo erro de validação
    cy.get("#emailLogin")
      .then(($input) => {
        expect($input[0].checkValidity()).to.eq(false)
      })

    cy.screenshot('login/deve-validar-campos-obrigatorios', {
      overwrite: true
    })

  })

  //Cenário de teste
  it('Deve validar login com senha incorreta', () => {
    
    //Preencher o campo email (email válido)
    cy.get('#emailLogin').type('admin@bluestock.com')

    //Preencher o campo senha (senha inválida)
    cy.get('#senhaLogin').type('SenhaErrada')

    //Clicar no botão 'Entrar'
    cy.get('#btnEntrar').click()

    //Verificar se o sistema exibe mensagem de erro
    cy.contains('E-mail ou senha inválidos.').should('be.visible')

    cy.screenshot('login/deve-validar-login-com-senha-incorreta', {
      overwrite: true
    })

  })

})