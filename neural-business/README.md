# Neural Business - Welcome Interface

Este é um projeto React com Tailwind CSS que implementa uma interface de boas-vindas para o Neural Business.

## Características

- Interface moderna com gradientes e efeitos visuais
- Design responsivo com Tailwind CSS
- Componentes React reutilizáveis
- Sistema de design com variáveis CSS customizadas
- Ícones SVG personalizados

## Estrutura do Projeto

```
neural-business/
├── public/
│   ├── assistente-lvl-1-fem-1.png   # Imagem do assistente virtual
│   ├── icon-logo-avatar.svg          # Avatar do usuário
│   └── flag.png                       # Bandeira do Brasil
├── src/
│   ├── components/
│   │   ├── BaseDuotoneIcons.jsx      # Ícone com gradiente
│   │   ├── BaseIcons.jsx              # Ícone base
│   │   ├── BaseIcons1.jsx             # Ícone de status
│   │   ├── BaseIcons2.jsx             # Ícone de repetir
│   │   ├── BaseIcons3.jsx             # Ícone de avançar
│   │   ├── IconComponentNode.jsx      # Ícone de grid
│   │   └── PropertyViewport.jsx       # Componente principal
│   ├── App.jsx                        # Componente raiz
│   └── index.css                      # Estilos globais + variáveis CSS
├── tailwind.config.js                 # Configuração do Tailwind
└── postcss.config.js                  # Configuração do PostCSS
```

## Instalação

```bash
cd neural-business
npm install
```

## Executar o Projeto

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

## Build para Produção

```bash
npm run build
```

## Tecnologias Utilizadas

- React 18
- Vite
- Tailwind CSS 3
- PostCSS
- Autoprefixer

## Customização

### Variáveis CSS

Todas as variáveis de design (fontes, cores, sombras) estão definidas no arquivo `src/index.css` e podem ser customizadas conforme necessário.

### Componentes de Ícones

Os ícones são componentes SVG React que podem ser facilmente substituídos ou modificados em `src/components/`.

### Assets

As imagens placeholder estão em `public/` e devem ser substituídas pelas imagens reais do projeto:
- `assistente-lvl-1-fem-1.png` - Imagem do assistente virtual
- `icon-logo-avatar.svg` - Logo/avatar do usuário
- `flag.png` - Bandeira (atualmente bandeira do Brasil)

## Notas

- O projeto usa a fonte "Geist" - certifique-se de importá-la no HTML ou substituir por outra fonte
- As imagens atuais são placeholders SVG e devem ser substituídas
- A interface foi projetada para 1280x832px mas é adaptável
