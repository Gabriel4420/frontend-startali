# 🚀 Gerenciador de Usuários - Frontend Challenge

> Projeto desenvolvido como parte de um desafio técnico para demonstrar habilidades em desenvolvimento Frontend moderno.

![Status](https://img.shields.io/badge/Status-Concluído-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite)

## 📋 Sobre o Projeto

Este é um **Single Page Application (SPA)** desenvolvido com **React** e **TypeScript**, focado em criar uma interface de gerenciamento de usuários (CRUD) eficiente, responsiva e com excelente experiência de usuário (UX).

O objetivo principal foi construir uma solução robusta que interage com uma API REST externa, implementando validações em tempo real e feedback visual imediato.

## ✨ Funcionalidades Principais

*   **📝 Cadastro de Usuários**: Formulário intuitivo para adição de novos usuários (Nome, Email, Idade).
*   **🔍 Busca Inteligente**: Filtragem em tempo real de usuários pelo nome diretamente na interface.
*   **⚡ Validação em Tempo Real**:
    *   Verificação de **duplicidade de E-mail** antes do envio.
    *   Verificação de **duplicidade de Nome** com feedback instantâneo.
*   **✏️ Edição Completa**: Modal interativo para atualizar dados dos usuários existentes.
*   **🗑️ Exclusão Segura**: Modal de confirmação para evitar remoções acidentais.
*   **📱 Mobile-First**: Layout totalmente responsivo, adaptado para celulares, tablets e desktops.
*   **🎨 UI Moderna**: Estilização limpa e performática utilizando a nova versão do **Tailwind CSS v4**.

## 🛠️ Tecnologias e Ferramentas

*   **[React 19](https://react.dev/)**: Biblioteca JavaScript para construção da interface.
*   **[TypeScript](https://www.typescriptlang.org/)**: Superset do JS para tipagem estática e código mais seguro.
*   **[Tailwind CSS v4](https://tailwindcss.com/)**: Framework CSS utilitário para estilização rápida e responsiva.
*   **[Vite](https://vitejs.dev/)**: Build tool de próxima geração para desenvolvimento ágil.
*   **[Lucide React](https://lucide.dev/)**: Biblioteca de ícones leves e consistentes.

## 🚀 Como Executar o Projeto

Siga os passos abaixo para rodar o projeto em sua máquina local.

### Pré-requisitos

*   Node.js instalado (versão 18 ou superior recomendada).
*   API rodando em `http://localhost:3333` (Json Server ou API customizada).

### Passo a Passo

1.  **Clone o repositório**
    ```bash
    git clone https://github.com/seu-usuario/frontend-startali.git
    cd frontend-startali
    ```

2.  **Instale as dependências**
    ```bash
    npm install
    # ou
    yarn
    ```

3.  **Inicie a API (Mock)**
    Certifique-se de que sua API está rodando na porta `3333`.
    > O projeto espera endpoints: `GET /users`, `POST /users`, `PUT /users/:id`, `DELETE /users/:id`.

4.  **Execute o Frontend**
    ```bash
    npm run dev
    ```

5.  **Acesse no Navegador**
    O projeto estará disponível em `http://localhost:5173` (ou a porta indicada no terminal).

## 🧠 Destaques de Implementação (Diferenciais)

*   **Clean Code**: Código estruturado, com funções pequenas e responsabilidades bem definidas.
*   **UX Aprimorada**: Uso de Modais para ações destrutivas ou de edição, mantendo o usuário no contexto.
*   **Feedback Visual**: Indicadores de carregamento (`loading`) e mensagens de erro claras.
*   **Tratamento de Erros**: Blocos `try/catch` robustos para lidar com falhas na comunicação com a API.

---

<p align="center">
  Feito com 💜 por Gabriel rodrigues para o desafio técnico.
</p>
