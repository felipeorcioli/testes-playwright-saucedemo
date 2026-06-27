# Testes Automatizados — Saucedemo

Suíte de testes automatizados com Playwright para o site [Saucedemo](https://www.saucedemo.com), 
um e-commerce fictício usado para prática de QA.

## 🧪 Cenários cobertos

### ✅ Testes de Login
| Cenário | Status |
|---|---|
| Login com sucesso | ✅ |
| Login com senha incorreta | ✅ |
| Login com usuário bloqueado | ✅ |

### 🐛 Bugs Documentados
| Cenário | Status |
|---|---|
| Filtro de produtos quebrado (problem_user) | ❌ Bug confirmado |

## 🛠️ Tecnologias

- [Playwright](https://playwright.dev/)
- JavaScript
- Node.js

## ▶️ Como executar

```bash
npm install
npx playwright install
npx playwright test
```

Para visualizar o relatório:

```bash
npx playwright show-report
```
