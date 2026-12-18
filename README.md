
# 💻 DevTrack — Tracker de Estudos & Vagas Tech

Aplicação web moderna e **100% gratuita (client-side)** desenvolvida em **React + Vite + Tailwind CSS v4** para organizar candidaturas em processos seletivos de tecnologia (via quadro Kanban) e acompanhar metas de estudo com métricas em tempo real.

> Projeto construído com foco em **arquitetura limpa, separação de responsabilidades e experiência do usuário** para portfólio de desenvolvimento Front-end.

---

## ✨ Funcionalidades

### 📊 Dashboard de Métricas
- Contadores em tempo real: **Total de Vagas**, **Testes Técnicos**, **Entrevistas** e **Estudos Concluídos**.
- Barra de progresso automática baseada nos tópicos concluídos no plano de estudos.

### 🗂️ Vagas Tech (Quadro Kanban)
- Fluxo organizado em 4 colunas: **Aplicado**, **Teste Técnico**, **Entrevista** e **Finalizado / Aprovado**.
- Movimentação por **Drag-and-Drop** (arrastar e soltar) ou via botões rápidos de navegação em cada card.
- Busca em tempo real por empresa ou cargo e filtro por modelo de trabalho (**Remoto**, **Híbrido**, **Presencial**).
- CRUD completo (criar, editar e excluir) com modal customizado de confirmação.

### 📚 Plano de Estudos
- Cadastro de tópicos por categoria (*Front-end*, *Back-end*, *IA / LLMs*, *Banco de Dados*, *DevOps*, *Soft Skills*).
- Controle de prioridade (**Alta**, **Média**, **Baixa**) e troca rápida de status (**A Estudar**, **Em Andamento**, **Concluído**).
- Filtros combinados por categoria e status.

### 🛠️ Recursos Adicionais (Zero Custo)
- **Persistência local automática** via `localStorage` (sem necessidade de backend ou banco de dados pago).
- **Backup em JSON**: exporte e importe todos os seus dados com um clique.
- **Tema Dark / Light Mode** com persistência da preferência do usuário.
- **Restauração de dados de exemplo** para facilitar demonstrações.

---

## 🚀 Tecnologias Utilizadas

- **[React](https://react.dev/)** — Construção de interfaces e gerenciamento de estado com Hooks e Custom Hooks.
- **[Vite](https://vitejs.dev/)** — Bundler e servidor de desenvolvimento ultrarrápido.
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Estilização utilitária e design responsivo com `@tailwindcss/vite`.
- **[Lucide React](https://lucide.dev/)** — Biblioteca de ícones leves e consistentes.
- **LocalStorage API** — Persistência client-side gratuita no navegador.

---

## 🏗️ Arquitetura de Pastas

A estrutura foi pensada para manter o código limpo, escalável e fácil de navegar:

```text
devtrack/
├── public/
├── src/
│   ├── components/
│   │   ├── jobs/               # KanbanBoard, JobCard, JobModal
│   │   ├── layout/             # Header, DashboardStats
│   │   ├── studies/            # StudyList, StudyModal
│   │   └── ui/                 # Modal, ConfirmDialog (reutilizáveis)
│   ├── constants/
│   │   └── status.js           # Colunas do Kanban, categorias e cores
│   ├── data/
│   │   └── initialData.js      # Dados de exemplo para demonstração
│   ├── hooks/
│   │   ├── useLocalStorage.js  # Custom Hook para persistência local
│   │   └── useTheme.js         # Custom Hook para Dark / Light mode
│   ├── utils/
│   │   └── exportImport.js     # Exportação e importação de backup JSON
│   ├── App.jsx                 # Orquestrador principal
│   ├── index.css               # Importação do Tailwind CSS v4
│   └── main.jsx                # Ponto de entrada da aplicação
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 💻 Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- Git

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/devtrack.git

# 2. Entre na pasta do projeto
cd devtrack

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Abra o navegador no endereço exibido no terminal (geralmente `http://localhost:5173`).

---

## 🌐 Deploy Gratuito (Live Demo)

Para publicar o projeto gratuitamente e deixar o link acessível no seu portfólio:

1. Suba o código para um repositório público no **GitHub**.
2. Acesse a **[Vercel](https://vercel.com/)** e conecte sua conta do GitHub.
3. Importe o repositório `devtrack` (a Vercel detecta automaticamente o **Vite**).
4. Clique em **Deploy** e adicione a URL gerada no topo deste README.

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Sinta-se à vontade para estudar, modificar e evoluir.

---
