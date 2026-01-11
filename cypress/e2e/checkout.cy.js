import CheckoutActions from '../actions/CheckoutActions';

describe('Checkout - AppActions', () => {

  it('Deve adicionar produto ao carrinho', () => {
    CheckoutActions.acessarLoja();
    CheckoutActions.adicionarPrimeiroProdutoAoCarrinho();

    cy.contains('foi adicionado no seu carrinho');
  });

});
