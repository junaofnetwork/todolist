# Portal Viagens 🌍✈️

Um portal de viagens moderno e responsivo desenvolvido com Next.js que simula uma plataforma de exploração de destinos turísticos.

## 📋 Visão Geral

Portal Viagens é uma aplicação web que permite aos usuários explorar destinos turísticos internacionais, visualizar informações detalhadas sobre cada local e obter recomendações sobre a melhor época para visitar.

## ✨ Características

- ✅ **Página Inicial Atraente**: Apresentação do portal com call-to-action para explorar destinos
- ✅ **Listagem de Destinos**: Galeria de 6 destinos turísticos com cards responsivos
- ✅ **Páginas Detalhadas**: Informações completas sobre cada destino incluindo:
  - Descrição abrangente
  - Pontos turísticos principais
  - Melhor época para visitar
  - Moeda local
- ✅ **Navegação Intuitiva**: Menu de navegação consistente em todas as páginas
- ✅ **Design Responsivo**: Totalmente otimizado para desktop, tablet e mobile
- ✅ **Estilização com CSS Modules**: Componentes estilizados de forma modular e reutilizável

## 🏗️ Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx               # Home page (/)
│   ├── page.module.css        # Estilos da home
│   ├── globals.css            # Estilos globais
│   └── destinos/
│       ├── page.tsx           # Página de listagem (/destinos)
│       ├── page.module.css    # Estilos da listagem
│       └── [id]/
│           ├── page.tsx       # Página de detalhes dinâmica (/destinos/[id])
│           └── page.module.css # Estilos do detalhe
├── components/
│   ├── Layout.tsx            # Componente Layout (Header + Footer)
│   ├── Layout.module.css     # Estilos do Layout
│   ├── CardDestino.tsx       # Componente Card de Destino
│   └── CardDestino.module.css # Estilos do Card
└── data/
    └── destinations.ts       # Dados dos destinos
```

## 🚀 Getting Started

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn

### Instalação

1. Navegue até o diretório do projeto:
```bash
cd portalviagens
```

2. Instale as dependências:
```bash
npm install
```

### Desenvolvimento

Para rodar o servidor de desenvolvimento:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

O aplicativo atualiza automaticamente quando você faz alterações nos arquivos.

### Build para Produção

```bash
npm run build
npm start
```

## 🎨 Tecnologias Utilizadas

- **Next.js 16.1.0** - Framework React com suporte a Server Components
- **TypeScript** - Tipagem estática para JavaScript
- **CSS Modules** - Estilização modular e componentizada
- **React 19** - Biblioteca UI moderna

## 📄 Páginas e Rotas

### `/` (Home)
Página inicial com apresentação do portal, destaque de benefícios e link para explorar destinos.

### `/destinos`
Página de listagem com grid responsivo de todos os destinos disponíveis. Cada card permite navegação para a página de detalhes.

### `/destinos/[id]`
Página dinâmica com informações detalhadas do destino selecionado. Rotas pré-renderizadas para todos os destinos.

## 🎯 Destinos Disponíveis

1. **Paris** (França) - A capital do amor e da arte
2. **Tóquio** (Japão) - Fusão de tradição e modernidade
3. **Rio de Janeiro** (Brasil) - A cidade maravilhosa
4. **Dubai** (Emirados Árabes Unidos) - Luxo e inovação
5. **Barcelona** (Espanha) - Arquitetura e cultura
6. **Sydney** (Austrália) - Beleza e vida ao ar livre

## 🎨 Design e Estilização

### Paleta de Cores
- **Primária**: #667eea (Roxo azulado)
- **Secundária**: #764ba2 (Roxo escuro)
- **Fundo**: #f5f5f5
- **Texto**: #333

### Princípios de Design
- Gradientes modernos
- Espaçamento harmônico
- Tipografia limpa e legível
- Efeitos hover interativos
- Responsividade em todos os breakpoints

## 🔧 Componentes Principais

### Layout
Componente reutilizável que fornece:
- Header com navegação
- Main content area
- Footer com links

### CardDestino
Componente que exibe:
- Imagem do destino com efeito zoom ao hover
- Nome e localização
- Resumo da descrição
- Link para página de detalhes

## 📱 Responsividade

O projeto é totalmente responsivo com breakpoints em:
- 480px (Mobile)
- 768px (Tablet)
- 1024px (Desktop)

## 🔍 Funcionalidades Futuras

- [ ] Filtro por região ou tipo de atração
- [ ] Sistema de avaliações e comentários
- [ ] Integração com APIs de clima
- [ ] Galeria de imagens expandida
- [ ] Sistema de favoritos
- [ ] Booking integrado

## 📝 Licença

Este projeto é de código aberto e disponível sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido como projeto educacional de Next.js e CSS Modules.

---

**Aproveite sua exploração pelo mundo! 🌎✈️**

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
