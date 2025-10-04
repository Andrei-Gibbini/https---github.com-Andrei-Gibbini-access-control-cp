#  ***access-control-cp: Controle de Acesso e Autenticação***
 
 
***Visão Geral do Projeto***

Este projeto é uma aplicação de página única (SPA) desenvolvida com Vite, React, e TypeScript. O objetivo principal é demonstrar um sistema de Controle de Acesso, aplicando técnicas modernas de desenvolvimento Front-End:
Validação Robusta: Uso do React Hook Form para gerenciar o estado e validar os formulários de Login e Cadastro.
Comunicação Assíncrona: Uso da Fetch API para interagir com um backend simulado (JSON Server).
Fluxo de Autenticação: Implementação da lógica de Verificação de Duplicidade no Cadastro e Simulação de Sessão via localStorage no Login.
Estilização: Utilização de classes utilitárias do Tailwind CSS para um layout responsivo e moderno.

---
***Tecnologias Utilizadas***
 
Frontend: React, TypeScript, Vite
Formulários: React Hook Form
Roteamento: React Router DOM
Backend Simulado: JSON Server
Estilização: Tailwind CSS

---
***Como Rodar o Projeto***
 
O projeto requer que o servidor de API (json-server) e o servidor de desenvolvimento (vite) estejam rodando simultaneamente.

--- 
***Pré-requisitos***
 
Certifique-se de ter o Node.js instalado.
 
1. Instalação de Dependências
 
```
npm install
```

2. Iniciar o Servidor da API (Backend)
 
Este comando inicia o JSON Server, que simula o banco de dados na porta 3001.

 
```
npm run server
``` 

3. Iniciar a Aplicação (Frontend)
 
Em um novo terminal, inicie o servidor de desenvolvimento.
 
```
npm run dev
```

Abra o navegador no endereço indicado pelo Vite (ex: http://localhost:5173).

---
***Funcionalidades Implementadas***
 
O projeto implementa o fluxo completo de acesso:
 
1. Cadastro (/cadastro)
 
Validação RHF: Todos os campos são validados por required e minLength.
Verificação de Duplicidade: O onSubmit realiza consultas fetch (GET) separadas para checar se o nomeUsuario e o email já existem antes de permitir o cadastro.
Criação: Em caso de sucesso, realiza o fetch (POST) para adicionar o novo usuário ao db.json.
 
2. Login ( / ou /login)
 
Validação RHF: Campos nomeUsuario e email validados.
Autenticação: A função checarUsuario realiza uma consulta fetch (GET) combinada para validar as credenciais.
Simulação de Sessão: Se as credenciais estiverem corretas, o objeto do usuário é salvo no localStorage.
 
3. Área Protegida (/usuario)
 
Proteção de Rota: A página usa useEffect para verificar se os dados do usuário estão presentes no localStorage. Caso contrário, o usuário é redirecionado para a tela de Login.
Exibição de Dados: Exibe o Nome Completo e Email do usuário logado.
Logout: Botão que limpa o localStorage e redireciona para a rota inicial.

---
# ***Integrantes do Grupo***

Nome Completo	            |       RM        |
----------------------------|-----------------|
Andrei de Paiva Gibbini	    |     563061      |
Isabela dos Santos Pinto	|     563422      |
Manuela de Lacerda Soares	|     564887      |