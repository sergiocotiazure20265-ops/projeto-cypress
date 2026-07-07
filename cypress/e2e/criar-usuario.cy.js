//Caso de teste - Tela de cadastro de usuário
describe('Tela de cadastro de usuário - Estoque de produtos', () => {

  //Executa antes de cada teste
  beforeEach(() => {
    //Abrir a página de cadastro de usuário
    cy.visit('https://sergiocotiazure20265-ops.github.io/produtos-cypress-site/cadastro.html');
  });

  //Cenário de teste
  it('Deve carrregar a tela de cadastro de usuário com sucesso.', () => {
    
    //Verificar se a página está exibindo os elementos:
    cy.contains('Criar conta').should('be.visible')
    cy.contains('Cadastre um usuário para acessar o sistema.').should('be.visible')
    cy.contains('Nome').should('be.visible')
    cy.contains('E-mail').should('be.visible')
    cy.contains('Senha').should('be.visible')
    cy.contains('Cadastrar').should('be.visible')

    //Gerando uma evidência do teste
    cy.screenshot('criar-usuario/deve-carregar-a-tela-de-cadastro-de-usuario-com-sucesso', {
      overwrite: true
    })
  })

  //Cenário de teste
  it('Deve realizar o cadastro de um usuário com sucesso.', () => {
    
    //Criando uma variável para gerar um email sempre com valor diferente
    const email = `usuarioteste${Date.now()}@email.com`

    //Preenchendo o nome do usuário
    cy.get('#nomeUsuario').type('Usuário teste')

    //Preenchendo o email do usuário
    cy.get('#emailUsuario').type(email)

    //Preenchendo a senha do usuário
    cy.get('#senhaUsuario').type('Senha@123')

    //Clicar no botão de cadastro
    cy.get('#btnCadastrarUsuario').click()

    //Verificar se a página exibe mensagem de sucesso
    cy.contains('Usuário cadastrado com sucesso. Você já pode fazer login.').should('be.visible')

    //Gerando uma evidência do teste
    cy.screenshot('criar-usuario/deve-realizar-o-cadastro-de-um-usuario-com-sucesso', {
      overwrite: true
    })

  })

  //Cenário de teste
  it('Deve validar campos obrigatórios ao tentar cadastrar sem preencher dados.', () => {
    
    //Clicar no botão 'Cadastrar'
    cy.get('#btnCadastrarUsuario').click();

    //Verificar se o campo 'nome' está exibindo mensagem de erro
    cy.get('#nomeUsuario').then(($input) => {
      expect($input[0].checkValidity()).to.eq(false)
    })

    //Gerando uma evidência do teste
    cy.screenshot('criar-usuario/deve-validar-campo-nome-como-obrigatorio', {
      overwrite: true
    })

    //Preencher o nome (não dar mais erro de validação)
    cy.get('#nomeUsuario').type('Usuário teste')

    //Clicar no botão 'Cadastrar'
    cy.get('#btnCadastrarUsuario').click();

    //Verificar se o campo 'email' está exibindo mensagem de erro
    cy.get('#emailUsuario').then(($input) => {
      expect($input[0].checkValidity()).to.eq(false)
    })

    //Gerando uma evidência do teste
    cy.screenshot('criar-usuario/deve-validar-campo-email-como-obrigatorio', {
      overwrite: true
    })

    //Preencher o email (não dar mais erro de validação)
    cy.get('#emailUsuario').type('usuarioteste@email.com')

    //Clicar no botão 'Cadastrar'
    cy.get('#btnCadastrarUsuario').click();

    //Verificar se o campo 'senha' está exibindo mensagem de erro
    cy.get('#senhaUsuario').then(($input) => {
      expect($input[0].checkValidity()).to.eq(false)
    })

    //Gerando uma evidência do teste
    cy.screenshot('criar-usuario/deve-validar-campo-senha-como-obrigatorio', {
      overwrite: true
    })
  })

  //Cenário de teste
  it('Não deve permitir o cadastro de usuários com o mesmo email.', () => {
    
    //Gerando os dados para cadastro do usuário
    const nome = 'Usuário teste'
    const email = `usuarioteste${Date.now()}@email.com`
    const senha = 'Senha@123'

    //Cadastrando um usuário com sucesso
    cy.get('#nomeUsuario').type(nome)
    cy.get('#emailUsuario').type(email)
    cy.get('#senhaUsuario').type(senha)
    cy.get('#btnCadastrarUsuario').click()
    cy.contains('Usuário cadastrado com sucesso. Você já pode fazer login.').should('be.visible')

    //Cadastrando o mesmo usuário novamente
    cy.get('#nomeUsuario').type(nome)
    cy.get('#emailUsuario').type(email)
    cy.get('#senhaUsuario').type(senha)
    cy.get('#btnCadastrarUsuario').click()

    //Deve exibir mensagem de erro
    cy.contains('Já existe um usuário cadastrado com este e-mail.').should('be.visible')

    //Gerando uma evidência do teste
    cy.screenshot('criar-usuario/nao-deve-permitir-o-cadastro-de-usuarios-com-o-mesmo-email', {
      overwrite: true
    })
  })

})