# Memo AI

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/05d187e2-2a5e-4dcf-935c-6a82ee9d8c1e" />

## Introdução

Memo AI é uma plataforma de IA que permite fazer upload de conversas em formato de áudio e gerar uma transcrição completa dessa conversa, bem como fazer um resumo detalhado. É possível também interagir com essas transcrições e resumos através de um chatbot.

<img src="https://img.shields.io/static/v1?label=STATUS&message=DEVELOPING&color=000000&style=for-the-badge"/> <img src="https://img.shields.io/static/v1?label=NODE&message=V20.18.1&color=000000&style=for-the-badge"/> <img src="https://img.shields.io/static/v1?label=LICENSE&message=MIT&color=000000&style=for-the-badge"/>

## Tecnologias

- Linguagem: [TypeScript](https://www.typescriptlang.org/)
- Biblioteca: [ReactJS](https://react.dev/)
- Framework: [Next.js](https://nextjs.org/)
- Componentes: [Shadcn-ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- Estilização: [Tailwind CSS](https://tailwindcss.com/)
- Ícones: [Lucide React](https://lucide.dev/)
- Data Fetching: [TanStack Query](https://tanstack.com/query/latest) (React Query)
- Formulários: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- Requisições HTTP: [Axios](https://axios-http.com/ptbr/docs/intro)
- SDK de IA: [Vercel AI SDK](https://ai-sdk.dev/) + [Google AI SDK](https://ai.google.dev/)
- Gerenciador de Pacotes: [pnpm](https://pnpm.io/)

## Estrutura do Projeto

```
memo-ai/
├── src/
│   ├── app/                    # App Router do Next.js
│   │   ├── (app)/              # Rotas da aplicação principal
│   │   │   ├── (dashboard)/    # Dashboard e páginas principais
│   │   │   ├── chat-bot/       # Página do chatbot
│   │   │   ├── documentos/     # Página de documentos
│   │   │   ├── transcricao/    # Página de transcrição
│   │   │   └── ajuda-suporte/  # Página de ajuda e suporte
│   │   ├── api/                # API Routes do Next.js
│   │   │   └── transcribe/     # Endpoint de transcrição
│   │   ├── globals.css         # Estilos globais
│   │   ├── layout.tsx          # Layout principal
│   │   └── providers.tsx       # Providers da aplicação
│   ├── components/             # Componentes React reutilizáveis
│   │   ├── ui/                 # Sistema de UI components (shadcn-ui)
│   │   ├── chat/               # Componentes do chat/chatbot
│   │   ├── dashboard/          # Componentes do dashboard
│   │   ├── documents/          # Componentes de documentos
│   │   ├── transcription/      # Componentes de transcrição
│   │   ├── sidebar/            # Componentes da sidebar
│   │   ├── layout/             # Componentes de layout
│   │   ├── global/             # Componentes globais
│   │   └── support/            # Componentes de suporte
│   ├── hooks/                  # Custom hooks do React
│   ├── services/               # Serviços de API e integração
│   ├── lib/                    # Configurações e utilitários
│   ├── utils/                  # Funções utilitárias
│   ├── contants/               # Constantes da aplicação
│   └── audios/                 # Arquivos de áudio de exemplo
├── public/                     # Assets públicos (imagens, ícones)
└── docs/                       # Documentação adicional
```

## Funcionalidades

- [x] Transcrição inteligente com identificação automática de falantes e timestamps.
- [x] Geração automática de resumos detalhados das transcrições.
- [x] Criação de atas de reunião profissionais a partir das transcrições.
- [ ] Análise completa do conteúdo transcrito com insights e métricas.
- [ ] Upload de arquivos de áudio e vídeo em múltiplos formatos.
- [ ] Chatbot interativo para consultas sobre o conteúdo das transcrições.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/izaiasmorais/memo-ai
cd memo-ai
```

Instale as dependências:

```bash
pnpm install
```

Configure o arquivo .env com suas credenciais:

```env
GEMINI_API_KEY=sua_chave_api_aqui
```

## Executando o Projeto

Inicie o servidor:

```bash
pnpm dev
```

Acesse o projeto em `http://localhost:3000`.

## Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou enviar pull requests.

## Licença

Este projeto está sob a licença MIT.
