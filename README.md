# AMA - Amigos Mãos Abertas

> **Matéria:** Desenvolvimento Web Front End  
> **Atividade:** Interface Moderna com React + Vite e Design System

Sistema de gestão de estoque para a ONG AMA, que arrecada produtos alimentícios para doação.

## Dupla

- Pedro Augusto
- Igor Salles

## Descrição

Painel de serviços digitais desenvolvido em React com Vite, Tailwind CSS e shadcn/ui. A aplicação representa o sistema de gestão de estoque da ONG AMA - Amigos Mãos Abertas, permitindo visualizar e gerenciar doações de alimentos com módulos de Entradas, Saídas, Relatórios e Alertas de estoque crítico. Suporta tema claro e escuro com cor primária em âmbar dourado.

## Tecnologias Utilizadas

- **React 19** — biblioteca de interface
- **Vite** — bundler e dev server
- **Tailwind CSS** — estilização utilitária
- **shadcn/ui** — componentes de interface (Card, Table, Badge, Button, DropdownMenu)
- **React Router DOM** — roteamento entre páginas
- **Lucide React** — ícones

## Como Executar

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev
```

Acesse em: http://localhost:5173

## Estrutura do Projeto

```
src/
├── components/
│   ├── layout/    # Header, Footer, ThemeToggle
│   ├── home/      # HeroSection, CardServico, ComoFunciona
│   └── ui/        # Componentes shadcn/ui
├── pages/         # Home, Entradas, Saidas, Relatorios, Alertas
├── data/          # Dados fictícios (mock.js)
└── lib/           # Utilitários (cn)
```

## Funcionalidades

- **Home** — Landing page com hero, módulos do sistema e passo a passo
- **Entradas** — Tabela de doações recebidas
- **Saídas** — Tabela de distribuições realizadas
- **Relatórios** — Métricas do estoque e movimentações recentes
- **Alertas** — Itens com estoque abaixo do nível mínimo
- **Theme Switch** — Alternância entre tema claro, escuro e sistema
