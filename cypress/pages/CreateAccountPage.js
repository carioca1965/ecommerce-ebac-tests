class CreateAccountPage {

    acessarCadastro() {
        cy.visit('/minha-conta/');
    }

    preencherEmail(email) {
        cy.get('#reg_email').type(email);
    }

    preencherSenha(senha) {
        cy.get('#reg_password').type(senha);
    }

    submeterCadastro() {
        cy.get('button[name="register"]', { timeout: 10000 })

            .click();

    }
}

module.exports = new CreateAccountPage();