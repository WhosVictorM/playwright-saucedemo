# language: pt

Funcionalidade: Carrinho de Compras
  História:
    Como usuário autenticado no SauceDemo,
    quero gerenciar itens no meu carrinho de compras,
    para que eu possa controlar os produtos que desejo adquirir.

  Cenário: Adicionar um produto ao carrinho
    Dado que eu estou autenticado no sistema
    Quando eu adiciono o primeiro produto ao carrinho
    Então o contador do carrinho exibe "1"

  Cenário: Adicionar múltiplos produtos ao carrinho
    Dado que eu estou autenticado no sistema
    Quando eu adiciono dois produtos ao carrinho
    Então o contador do carrinho exibe "2"

  Cenário: Remover produto do carrinho
    Dado que eu estou autenticado no sistema
    E eu adicionei um produto ao carrinho
    Quando eu acesso o carrinho e removo o produto
    Então o carrinho fica vazio

  Cenário: Continuar comprando a partir do carrinho
    Dado que eu estou autenticado no sistema
    E eu adicionei um produto ao carrinho
    Quando eu acesso o carrinho e clico em "Continue Shopping"
    Então eu sou redirecionado para a página de produtos
