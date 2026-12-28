# Biblioteca de animações

Coleção de referências de animações, efeitos, componentes e repositórios de design, com demos prontas para abrir no navegador. A página principal lista os cards, e cada card aponta para a fonte original.

## Como usar

1. Abra `index.html` no navegador (duplo clique).
2. Filtre pela categoria ou pesquise por tag.
3. Clique no card para ver a demo, ou copie o prompt sugerido.

As demos ficam em `demos/`. O `pack.html` reúne os componentes nativos do projeto, em `pack/`.

## Adicionar um card

Abra uma issue com o título `+ novo card` e cole o link de um post do X. O workflow `.github/workflows/novo-card.yml` roda `scripts/adicionar_card.py`, cria o card em `data/itens.json` e comenta na issue. Só o dono do repositório consegue acionar o workflow.

Também há issues para editar (`editar card`) e reordenar (`ordenar cards`).

## Estrutura

- `index.html`, `icones.js`, `marcas.js`: a biblioteca e os ícones e logos desenhados.
- `data/itens.json`: os cards (id, título, categoria, tags, fonte, prompt).
- `demos/`, `demos.css`, `demos2.css`, `demos2.js`: as demos de animação.
- `pack.html`, `pack/`: componentes nativos (botões, texto, campos, gráficos, fundos).
- `scripts/`: automações para criar, editar, ordenar e completar os cards.

## Requisitos

- Um navegador moderno para abrir as páginas.
- Para os scripts: Python 3.12 e acesso à internet, porque o card busca o post no X pelo endpoint público de embed.
