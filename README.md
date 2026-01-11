
# 🛒 Testes Automatizados E-commerce EBAC

Projeto de automação de testes desenvolvido para o módulo de Cypress da **EBAC**.

Os testes foram implementados utilizando duas abordagens distintas:
- **Page Objects** para o fluxo de criação de conta
- **AppActions** para o fluxo de checkout (carrinho de compras)

---

## 🔗 Loja utilizada

Site oficial da EBAC para testes:

http://lojaebac.ebaconline.art.br/

---

## 🧪 Cenários automatizados

### ✅ Criação de Conta (Page Objects)
- Acessar página "Minha Conta"
- Preencher e-mail válido
- Preencher senha válida
- Submeter cadastro
- Validar criação da conta

### ✅ Checkout (AppActions)
- Adicionar produto ao carrinho
- Acessar carrinho
- Prosseguir para checkout
- Preencher dados obrigatórios
- Finalizar pedido

---

## 🧰 Tecnologias utilizadas

- Node.js 18 (LTS)
- Cypress 13.6.6
- JavaScript
- Page Objects
- AppActions

---

## ▶️ Como executar o projeto

### 1️⃣ Instalar dependências
```bash
npm install

Executar os testes em modo headless
npx cypress run --browser electron

🌿 Branch utilizada

main

📌 Observações

O projeto foi executado em ambiente Windows

Os testes são executados em modo headless

O repositório é público conforme solicitado no exercício

👨‍🎓 Autor

Eduardo
Projeto desenvolvido para a EBAC
