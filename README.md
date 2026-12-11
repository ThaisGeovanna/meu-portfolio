# Portfólio | Thaís Oliveira

Meu portfólio pessoal, desenvolvido para apresentar quem eu sou, meus projetos, minhas habilidades e meus certificados. O site é bilíngue (português e inglês) e foi construído com React.

> Acesse o site: **https://meu-portfolio-eta-sage.vercel.app**

## Sobre o projeto

Sou estudante de Engenharia de Software e de Análise e Desenvolvimento de Sistemas (ADS) na Universidade Ceuma. Criei este portfólio para reunir meu trabalho em um só lugar e para praticar, na prática, os fundamentos do desenvolvimento front-end: componentes, estado, estilização responsiva e acessibilidade.

## Funcionalidades

- Site em **dois idiomas** (PT/EN), com troca instantânea por botão
- Layout **responsivo**, que se adapta a computador, tablet e celular
- Seções: Início, Sobre mim, Projetos, Habilidades, Certificados e Contato
- Navegação suave pelo menu fixo no topo
- Cartões de projeto reutilizáveis, gerados a partir de uma lista de dados
- Atenção à **acessibilidade**: foco visível pelo teclado, texto alternativo na foto, atributo `lang` atualizado conforme o idioma e respeito a quem prefere menos animação
- Tema claro em rosa pastel e branco

## Prints de tela

| Desktop | Mobile |
|---|---|
| ![Versão desktop do portfólio](docs/desktop.png) | ![Versão mobile do portfólio](docs/mobile.png) |

## Tecnologias

| Tecnologia | Para que foi usada |
|---|---|
| [React](https://react.dev) | Construção da interface com componentes |
| [Vite](https://vitejs.dev) | Criação do projeto e servidor de desenvolvimento |
| JavaScript (JSX) | Lógica e estrutura dos componentes |
| CSS puro | Estilização, sem frameworks (variáveis, Flexbox, Grid, `clamp()`) |
| Google Fonts | Fontes Young Serif e Nunito Sans |
| Git e GitHub | Controle de versão e hospedagem do código |

## Conceitos de React aplicados

- **Componentes e props:** cada seção é um componente, e o `CartaoProjeto` é reutilizado para cada projeto
- **`useState`:** guarda o idioma escolhido
- **`useEffect`:** atualiza o atributo `lang` da página quando o idioma muda
- **`map()` e `key`:** geram listas (parágrafos, projetos, habilidades) a partir de dados

## Estrutura de pastas

```
meu-portfolio/
├── public/
├── src/
│   ├── App.jsx      # componentes, textos PT/EN e dados do site
│   ├── App.css      # estilos e variáveis de cor
│   ├── main.jsx     # ponto de entrada do React
│   └── foto.jpg     # foto de perfil
├── index.html
├── package.json
└── README.md
```

## Como rodar o projeto

Pré-requisito: [Node.js](https://nodejs.org) (versão LTS).

```bash
# 1. Clone o repositório
git clone https://github.com/ThaisGeovanna/meu-portfolio.git

# 2. Entre na pasta
cd meu-portfolio

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Abra o endereço mostrado no terminal (geralmente `http://localhost:5173`).

## Deploy e links de acesso

| O quê | Link |
|---|---|
| Site publicado (Vercel) | https://meu-portfolio-eta-sage.vercel.app |
| Repositório no GitHub | https://github.com/ThaisGeovanna/meu-portfolio |

### Outros comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão final na pasta `dist` |
| `npm run preview` | Mostra localmente a versão gerada pelo build |

## Como personalizar

Todo o conteúdo fica no topo do arquivo `src/App.jsx`:

- `links` e `nome`: dados fixos e links de contato
- `habilidades`: lista de habilidades
- `textos.pt` e `textos.en`: todos os textos do site nos dois idiomas, incluindo os projetos

As cores e as fontes ficam nas variáveis do `:root`, no início de `src/App.css`.

## Projeto em destaque

**Movimento Leve:** painel para profissionais de saúde (fisioterapeutas, terapeutas ocupacionais e cuidadores) acompanharem o desempenho de cada paciente na atividade "Segure o bonequinho". Projeto em colaboração.
[Ver código](https://github.com/Thiago2202/Sebrae_Supernova)

## Certificados

Meus certificados de cursos e formações estão reunidos neste repositório:
[certificados-certificates](https://github.com/ThaisGeovanna/certificados-certificates)

## Contato

- E-mail: thaisgeovanna001@gmail.com
- GitHub: [ThaisGeovanna](https://github.com/ThaisGeovanna)
- LinkedIn: [Thaís Geovanna](https://www.linkedin.com/in/tha%C3%ADs-geovanna/)
- Instagram: [@thais_.gfo](https://www.instagram.com/thais_.gfo)

## Reflexão: por que documentar e publicar um projeto?

**Qual o impacto de ter um projeto documentado e publicado no meu portfólio?**
Um projeto publicado é uma prova que qualquer pessoa pode abrir, testar e conferir. Em vez de dizer que sei React, eu mostro um site funcionando, com o código aberto para ser avaliado. A documentação completa isso: ela mostra que sei explicar o que construí, organizar as informações e pensar em quem vai usar ou continuar o projeto. Também me obrigou a revisar minhas decisões e a entender melhor o que fiz, o que fortalece meu aprendizado. Para quem está começando, como eu, esse conjunto transforma um estudo em evidência de capacidade.

**Por que o README é a primeira coisa que um recrutador lê?**
Porque é a porta de entrada do repositório: o GitHub o exibe automaticamente, e quem avalia muitos perfis tem pouco tempo e precisa decidir rápido se vale aprofundar. Em poucos segundos, o README responde o que é o projeto, com quais tecnologias foi feito e como rodá-lo. Um README claro sinaliza comunicação, cuidado e profissionalismo, qualidades tão importantes quanto o código. Já um repositório sem explicação obriga a pessoa a adivinhar, e muitas vezes ela simplesmente segue para o próximo.

---

Feito por Thaís Oliveira.