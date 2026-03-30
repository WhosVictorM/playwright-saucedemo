# Playwright SauceDemo - Testes Automatizados

Projeto de automação de testes com [Playwright](https://playwright.dev/) para o site de demonstração [SauceDemo](https://www.saucedemo.com), desenvolvido para a disciplina de Engenharia de Software.

## 🧪 Funcionalidades Testadas

| Funcionalidade | Cenários | Arquivo Gherkin | Arquivo de Teste |
|---|---|---|---|
| Login | 5 cenários | `features/login.feature` | `tests/login.spec.js` |
| Carrinho de Compras | 4 cenários | `features/carrinho.feature` | `tests/carrinho.spec.js` |
| Checkout | 4 cenários | `features/checkout.feature` | `tests/checkout.spec.js` |
| Ordenação de Produtos | 4 cenários | `features/ordenacao.feature` | `tests/ordenacao.spec.js` |

## 🏗️ Estrutura do Projeto

```
playwright-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml       # Pipeline CI/CD no GitHub Actions
├── features/                    # Cenários em formato Gherkin (BDD)
│   ├── login.feature
│   ├── carrinho.feature
│   ├── checkout.feature
│   └── ordenacao.feature
├── pages/                       # Page Object Model (POM)
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/                       # Testes Playwright
│   ├── login.spec.js
│   ├── carrinho.spec.js
│   ├── checkout.spec.js
│   └── ordenacao.spec.js
├── playwright.config.js         # Configuração do Playwright
├── package.json
└── README.md
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- npm

### Instalação

```bash
# Instalar dependências
npm install

# Instalar navegadores do Playwright
npx playwright install chromium
```

### Executar os Testes

```bash
# Executar todos os testes (modo headless)
npm test

# Executar com interface gráfica do navegador
npm run test:headed

# Visualizar relatório HTML após a execução
npm run test:report
```

## 🤖 CI/CD com GitHub Actions

O projeto está configurado para executar automaticamente no GitHub Actions a cada push ou pull request na branch `main`/`master`. O relatório de testes é salvo como artefato por 30 dias.

## 🎯 Site de Demonstração

**URL:** https://www.saucedemo.com

**Credenciais de teste:**
| Usuário | Senha | Situação |
|---|---|---|
| `standard_user` | `secret_sauce` | ✅ Acesso normal |
| `locked_out_user` | `secret_sauce` | 🚫 Usuário bloqueado |
| `problem_user` | `secret_sauce` | ⚠️ Usuário com problemas |

## 📐 Padrões Utilizados

- **Page Object Model (POM):** cada página do sistema é representada por uma classe
- **BDD com Gherkin:** cenários descritos em português no formato Given/When/Then
- **Hooks `beforeEach`:** login automatizado antes de testes que exigem autenticação
