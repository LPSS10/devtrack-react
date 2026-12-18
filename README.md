# DevTrack — Job Applications Kanban & Study Tracker

Aplicação web desenvolvida em **React** para organizar candidaturas em vagas de tecnologia (quadro Kanban com *drag-and-drop* e filtros) e acompanhar o progresso do plano de estudos, com persistência local em `localStorage`, **Dark/Light Mode**, backup em **JSON** e hospedagem gratuita na **Vercel**.

<p align="left">
  <a href="https://devtrack-react-roan.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/Demo%20Ao%20Vivo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Demo Ao Vivo na Vercel" />
  </a>
  <a href="https://github.com/LPSS10/devtrack-react" target="_blank">
    <img src="https://img.shields.io/badge/Reposit%C3%B3rio-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Repositório no GitHub" />
  </a>
</p>

> **[Acessar DevTrack Online (Vercel)](https://devtrack-react-roan.vercel.app/)**

![Demonstração do DevTrack](assets/demo.png)

---

## Destaques para Recrutadores

* **Arquitetura modular por domínio:** separação clara entre `constants`, `data`, `hooks`, `utils` e `components` (`ui`, `layout`, `jobs`, `studies`), facilitando manutenção e escalabilidade.
* **Estado previsível e hooks customizados:** encapsulamento de persistência (`useLocalStorage`) e tema (`useTheme`), evitando lógica de infraestrutura espalhada pela interface.
* **UX completa sem dependência de backend:** *drag-and-drop* nativo HTML5 com fallback por botões, filtros combinados, modais reutilizáveis, confirmação de exclusão, *toasts* de feedback e exportação/importação de backup em JSON.
* **Deploy contínuo (CI/CD):** build automatizado com Vite e publicação em `https://devtrack-react-roan.vercel.app/` a cada *push* na branch `main`.

---

## Tecnologias Utilizadas

| Camada / Área | Tecnologia | Papel no Projeto |
| :--- | :--- | :--- |
| **UI & Componentização** | **React** | Construção de interfaces reativas, modais, filtros e abas |
| **Bundler & Dev Server** | **Vite** | Compilação rápida, HMR e otimização de build para produção |
| **Estilização** | **Tailwind CSS v4** (`@tailwindcss/vite`) | Design responsivo, tokens utilitários e suporte a Dark/Light Mode |
| **Ícones** | **Lucide React** | Iconografia consistente e acessível |
| **Persistência** | **Web Storage API (`localStorage`)** | Salvamento automático de vagas, estudos e preferência de tema |
| **Portabilidade de Dados** | **JSON Backup / Restore** | Exportação e importação de snapshots sem perda de dados |
| **Controle de Versão** | **Git & GitHub** | Histórico de commits e repositório público (`LPSS10/devtrack-react`) |
| **Hospedagem** | **Vercel** | Deploy gratuito com SSL e integração contínua |

---

## Funcionalidades

### Vagas Tech (Kanban)
* Colunas: **Aplicado**, **Teste Técnico**, **Entrevista** e **Finalizado / Aprovado**.
* Criação, edição e exclusão de vagas (empresa, cargo, modelo de trabalho, link e anotações).
* Movimentação por *drag-and-drop* ou setas rápidas entre etapas.
* Busca por empresa/cargo e filtro por modelo (`Remoto`, `Híbrido`, `Presencial`).

### Plano de Estudos & Dashboard
* Cards de métricas em tempo real (total de vagas, testes técnicos, entrevistas e estudos concluídos).
* Barra de progresso percentual do plano de estudos.
* Cadastro e edição de tópicos com categoria, prioridade (`Alta`, `Média`, `Baixa`) e status.

### Backup & Tema
* Exportar e importar backup completo em `.json`.
* Restaurar dados iniciais de demonstração.
* Alternância entre **Dark Mode** e **Light Mode**.

---

## Estrutura de Pastas

```text
devtrack/
├── assets/
│   └── demo.png
├── src/
│   ├── components/
│   │   ├── jobs/
│   │   │   ├── JobCard.jsx
│   │   │   ├── JobModal.jsx
│   │   │   └── KanbanBoard.jsx
│   │   ├── layout/
│   │   │   ├── DashboardStats.jsx
│   │   │   └── Header.jsx
│   │   ├── studies/
│   │   │   ├── StudyList.jsx
│   │   │   └── StudyModal.jsx
│   │   └── ui/
│   │       ├── ConfirmDialog.jsx
│   │       └── Modal.jsx
│   ├── constants/
│   │   └── status.js
│   ├── data/
│   │   └── initialData.js
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useTheme.js
│   ├── utils/
│   │   └── exportImport.js
│   ├── App.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js

Como Executar Localmente

# 1. Clonar o repositório
git clone [https://github.com/LPSS10/devtrack-react.git](https://github.com/LPSS10/devtrack-react.git)

# 2. Acessar a pasta do projeto
cd devtrack-react

# 3. Instalar dependências
npm install

# 4. Iniciar o servidor de desenvolvimento
npm run dev

Autor
Luís Paulo da Silva de Siqueira

GitHub: @LPSS10

Demo: devtrack-react-roan.vercel.app