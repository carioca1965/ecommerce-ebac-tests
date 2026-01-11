class CheckoutActions {

  acessarLoja() {
    cy.visit('/');
  }

  adicionarPrimeiroProdutoAoCarrinho() {
    cy.get('.product').first().click();
    cy.get('button.single_add_to_cart_button').click();
  }

}

export default new CheckoutActions();
