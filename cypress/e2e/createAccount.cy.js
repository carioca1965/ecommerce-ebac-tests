import CreateAccountPage from '../pages/CreateAccountPage';

describe('Criação de Conta - Page Objects', () => {

  it('Deve criar uma conta com dados válidos', () => {
    const email = `teste${Date.now()}@email.com`;
    const senha = 'Teste@123';

    CreateAccountPage.acessarCadastro();
    CreateAccountPage.preencherEmail(email);
    CreateAccountPage.preencherSenha(senha);
    CreateAccountPage.submeterCadastro();

    cy.contains('Olá');
  });

});
