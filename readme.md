# Portfólio Fictício — Projeto de Desenvolvimento Web

## 📌 Sobre o projeto

Este projeto consiste no desenvolvimento de um portfólio fictício com o objetivo de simular uma aplicação web profissional, explorando conceitos de design, desenvolvimento frontend e integração com backend.

A proposta é criar uma experiência digital moderna, interativa e responsiva, capaz de apresentar informações, projetos e habilidades de maneira organizada, além de oferecer um canal de comunicação funcional entre o visitante e o responsável pelo portfólio.

## 🎯 Por que este projeto foi criado?

O principal motivo para desenvolver este projeto é colocar em prática conhecimentos de Engenharia de Software e transformar conceitos teóricos em uma aplicação funcional.

Além de construir uma interface visualmente agradável, a ideia é compreender como diferentes partes de uma aplicação trabalham em conjunto, desde a experiência do usuário até o processamento de informações no servidor.

O projeto também busca simular desafios encontrados no desenvolvimento de aplicações reais, permitindo explorar organização de código, componentização, comunicação entre serviços, validação de dados e boas práticas de desenvolvimento.

## 🚀 Objetivos

- Desenvolver uma interface moderna, responsiva e acessível.
- Aplicar conceitos de componentização e reutilização de código.
- Criar uma estrutura organizada para o frontend e o backend.
- Implementar um formulário de contato com envio de mensagens por e-mail.
- Aprender a realizar requisições HTTP entre frontend e backend.
- Explorar a utilização do Docker para padronizar o ambiente de desenvolvimento.
- Praticar versionamento de código com Git e GitHub.

## 🛠️ Tecnologias utilizadas

### Frontend
- **React** — construção de interfaces baseadas em componentes.
- **TypeScript** — tipagem estática para maior previsibilidade e manutenção do código.
- **Vite** — ambiente de desenvolvimento e ferramenta de build.
- **Tailwind CSS** — estilização e criação de layouts responsivos.

### Backend
- **Node.js** — execução do servidor.
- **Nodemailer** — integração para envio de mensagens por e-mail.

### Infraestrutura e ferramentas
- **Docker** — containerização e padronização do ambiente.
- **Git e GitHub** — versionamento e gerenciamento do código-fonte.

## ⚙️ Funcionalidades planejadas

- [ ] Página inicial com apresentação do portfólio.
- [ ] Seção de apresentação pessoal.
- [ ] Exibição de projetos e tecnologias utilizadas.
- [ ] Seção de habilidades técnicas.
- [ ] Formulário de contato com validação de campos.
- [ ] API para receber e processar mensagens do formulário.
- [ ] Envio de mensagens para um endereço de e-mail configurado.
- [ ] Tratamento de erros e respostas da API.
- [ ] Configuração do ambiente com Docker.
- [ ] Layout adaptado para dispositivos móveis e desktops.

## 🧠 Aprendizados esperados

Durante o desenvolvimento, o objetivo é aprofundar conhecimentos em:

- Arquitetura e organização de projetos frontend e backend.
- Criação e manutenção de componentes reutilizáveis.
- Comunicação entre aplicações por meio de APIs REST.
- Validação de dados e tratamento de erros.
- Gerenciamento de variáveis de ambiente e informações sensíveis.
- Configuração de serviços e dependências com Docker.
- Boas práticas de versionamento e documentação.

## 📂 Estrutura do projeto

A estrutura poderá ser organizada da seguinte maneira:

```text
portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middlewares/
│   │   └── config/
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

*Observação: a estrutura é uma proposta inicial e pode ser adaptada conforme a evolução do projeto.*

## 🔐 Segurança

O backend será responsável por processar as mensagens recebidas pelo formulário de contato.

Credenciais de e-mail e outras informações sensíveis deverão ser armazenadas em variáveis de ambiente, nunca diretamente no código-fonte. Também serão considerados mecanismos de validação de entrada, tratamento de erros e proteção contra envios automatizados abusivos.

## 📈 Evolução do projeto

O projeto será desenvolvido de forma incremental, começando pela estrutura visual e avançando para a integração com o backend e a configuração do ambiente.

A intenção é documentar as decisões técnicas e os desafios encontrados ao longo do processo, mantendo o projeto como um registro prático da evolução dos conhecimentos em desenvolvimento web.

## 👨‍💻 Considerações finais

Mais do que criar uma página de apresentação, este projeto representa uma oportunidade de desenvolver uma aplicação de ponta a ponta, conectando interface, lógica de servidor e ferramentas de infraestrutura.

A proposta é utilizar o desenvolvimento como um processo contínuo de aprendizado, experimentação e melhoria, buscando soluções organizadas, funcionais e próximas das práticas utilizadas no mercado.

---

**Status:** Em desenvolvimento.

**Finalidade:** Projeto fictício para estudo, prática e demonstração de conhecimentos em desenvolvimento web.
