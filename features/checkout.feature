# language: pt

Funcionalidade: Checkout
  História:
    Como usuário autenticado no SauceDemo,
    quero finalizar a compra dos produtos no meu carrinho,
    para que eu possa concluir meu pedido com sucesso.

  Cenário: Finalizar compra com sucesso
    Dado que eu estou autenticado e tenho produtos no carrinho
    Quando eu acesso o carrinho e clico em "Checkout"
    E preencho meu nome "João", sobrenome "Silva" e CEP "12345-678"
    E clico em "Continue"
    E clico em "Finish"
    Então a mensagem de pedido concluído é exibida

  Cenário: Tentar finalizar checkout sem preencher o nome
    Dado que eu estou autenticado e tenho produtos no carrinho
    Quando eu acesso o carrinho e clico em "Checkout"
    E clico em "Continue" sem preencher os dados
    Então uma mensagem de erro de campo obrigatório no checkout é exibida

  Cenário: Tentar finalizar checkout sem preencher o sobrenome
    Dado que eu estou autenticado e tenho produtos no carrinho
    Quando eu acesso o carrinho e clico em "Checkout"
    E preencho apenas o nome "João" sem sobrenome e CEP
    E clico em "Continue"
    Então uma mensagem de erro de sobrenome obrigatório é exibida

  Cenário: Verificar resumo do pedido antes de finalizar
    Dado que eu estou autenticado e tenho produtos no carrinho
    Quando eu acesso o carrinho e clico em "Checkout"
    E preencho meu nome "Maria", sobrenome "Santos" e CEP "54321-000"
    E clico em "Continue"
    Então eu visualizo o resumo com o valor total do pedido
