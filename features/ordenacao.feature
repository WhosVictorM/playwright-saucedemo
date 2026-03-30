# language: pt

Funcionalidade: Ordenação de Produtos
  História:
    Como usuário autenticado no SauceDemo,
    quero ordenar os produtos por diferentes critérios,
    para que eu possa encontrar o produto desejado mais facilmente.

  Cenário: Ordenar produtos de A a Z
    Dado que eu estou autenticado e na página de produtos
    Quando eu seleciono a ordenação "Nome (A a Z)"
    Então os produtos são exibidos em ordem alfabética crescente

  Cenário: Ordenar produtos de Z a A
    Dado que eu estou autenticado e na página de produtos
    Quando eu seleciono a ordenação "Nome (Z a A)"
    Então os produtos são exibidos em ordem alfabética decrescente

  Cenário: Ordenar produtos por menor preço
    Dado que eu estou autenticado e na página de produtos
    Quando eu seleciono a ordenação "Preço (menor para maior)"
    Então os produtos são exibidos do mais barato para o mais caro

  Cenário: Ordenar produtos por maior preço
    Dado que eu estou autenticado e na página de produtos
    Quando eu seleciono a ordenação "Preço (maior para menor)"
    Então os produtos são exibidos do mais caro para o mais barato
