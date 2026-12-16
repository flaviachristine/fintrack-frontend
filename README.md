# FinTrack Web

Interface do FinTrack, um app de controle financeiro pessoal: registro de receitas e despesas, organizados por categorias e acompanhamento com dashboard.

Este é o **frontend** do FinTrack. A API está em [fintrack-api](https://github.com/flaviachristine/fintrack-backend).

## 🔗 Links

- **App:** [fintrack.vercel.app](fintrack-frontend-three-alpha.vercel.app)
- **API (Swagger):** [fintrack-api-3uux.onrender.com/swagger-ui.html](https://fintrack-api-3uux.onrender.com/swagger-ui.html)

## 📸 Telas

<!-- Coloque os prints na pasta docs/ e ajuste os nomes dos arquivos -->
| Dashboard | Transações |
|---|---|
| ![Dashboard](docs/dashboard.png) | ![Transações](docs/transactions.png) |

## ✨ Funcionalidades

- Cadastro e login, com sessão salva no navegador
- Rotas protegidas: quem não está logado volta para o login
- **Transações:** listagem por mês, criação, edição e exclusão num modal
- O formulário filtra as categorias conforme o tipo escolhido (receita ou despesa)
- **Categorias:** CRUD com cor personalizada
- **Dashboard:** cards de receitas, despesas e saldo, gráfico de rosca por categoria e gráfico de barras com o ano
- Navegação entre meses com o seletor de mês

## 🛠️ Tecnologias

| Para quê | Tecnologia |
|---|---|
| Base | React, TypeScript, Vite |
| Estilo | Tailwind CSS v4, lucide-react (ícones), fonte Poppins |
| Rotas | React Router v7 |
| Dados do servidor | TanStack Query, Axios |
| Formulários | React Hook Form + Zod |
| Gráficos | Recharts |
| Deploy | Vercel |

## 💻 Como rodar localmente

**Pré-requisitos:** Node.js 20+ e a [API](https://github.com/flaviachristine/fintrack-backend) rodando.

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Crie um arquivo `.env` na raiz:
   ```env
   VITE_API_URL=http://localhost:8080
   ```
3. Rode:
   ```bash
   npm run dev
   ```
   O app abre em `http://localhost:5173`.

## 👩‍💻 Autora

**Flávia**: [LinkedIn](https://www.linkedin.com/in/flaviachp/) · [GitHub](https://github.com/flaviachristine)