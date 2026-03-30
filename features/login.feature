# language: pt

Funcionalidade: Login
  História:
    Como usuário do SauceDemo,
    quero realizar login no sistema,
    para que eu possa acessar o catálogo de produtos.

  Cenário: Login com sucesso
    Dado que eu estou na página de login
    Quando eu digito o usuário "standard_user" e a senha "secret_sauce"
    E aperto o botão "Login"
    Então a página de inventário de produtos é exibida

  Cenário: Login com usuário inválido
    Dado que eu estou na página de login
    Quando eu digito o usuário "usuario_invalido" e a senha "secret_sauce"
    E aperto o botão "Login"
    Então uma mensagem de erro de credenciais inválidas é exibida

  Cenário: Login com senha inválida
    Dado que eu estou na página de login
    Quando eu digito o usuário "standard_user" e a senha "senha_errada"
    E aperto o botão "Login"
    Então uma mensagem de erro de credenciais inválidas é exibida

  Cenário: Login com usuário bloqueado
    Dado que eu estou na página de login
    Quando eu digito o usuário "locked_out_user" e a senha "secret_sauce"
    E aperto o botão "Login"
    Então uma mensagem de erro de usuário bloqueado é exibida

  Cenário: Login com campos vazios
    Dado que eu estou na página de login
    Quando eu aperto o botão "Login" sem preencher os campos
    Então uma mensagem de erro de campo obrigatório é exibida
