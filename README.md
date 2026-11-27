- **Aluno(s):** Cássio Borghetti Soder (1139496) André Alves Neto (1139890)
- **Disciplina:** Desenvolvimento Frontend · Atitus Educação
- **Tecnologia:** HTML, CSS e JavaScript puro (sem bibliotecas, sem build)
- **API consumida:** GeoPoint API, recurso `/api/points`
- **URL da API usada:** `http://localhost:8080` (definida em um único lugar: `js/api.js`, constante `API_URL`)

## Como rodar
1. Suba a GeoPoint API (porta 8080 ou ajuste `API_URL` em `js/api.js`).
2. Abra `index.html` no navegador ou use a extensão **Live Server** do VS Code.

> A API precisa permitir requisições da origem do front (CORS). Se aparecer
> "Não foi possível conectar à API", confira se ela está no ar e a URL em `js/api.js`.

## Telas e rotas
| Arquivo | Tela | Operações |
|---|---|---|
| `index.html` | Listagem | GET lista, filtro local, excluir |
| `formulario.html` | Cadastro | POST |
| `ponto.html?id=...` | Detalhe | GET por id, excluir |
| `formulario.html?id=...` | Edição | GET por id + PUT |

O mesmo `formulario.html` serve para cadastrar e editar: com `?id=` carrega o ponto e faz PUT; sem `id`, faz POST.

## Estrutura
```
├── index.html / formulario.html / ponto.html
├── css/style.css          ← estilo único, baseado no protótipo do Figma
└── js/
    ├── api.js             ← fetch + utilitários (URL base, status 204, erros)
    ├── componentes.js     ← montarNavbar, criarIcone, criarBotao, criarCelula, criarLinhaPonto
    ├── lista.js           ← listagem, filtro, exclusão
    ├── formulario.js      ← cadastro/edição, validação
    └── detalhe.js         ← detalhe, exclusão
```

## O que foi implementado
- Listagem em `<table>` (Nome, Descrição, Latitude, Longitude, Ações: Ver, Editar, Excluir); o nome leva ao detalhe.
- Filtro por nome e descrição, sem diferenciar maiúsculas/minúsculas nem acentos, feito no frontend.
- Estados: "Carregando...", erro da API e "Nenhum ponto encontrado".
- Formulário com validação (nome obrigatório e até 100 caracteres, descrição até 255, latitude entre -90 e 90, longitude entre -180 e 180). Aceita vírgula ou ponto decimal e envia latitude/longitude como número. O `id` nunca é enviado.
- Botão de salvar desabilitado durante a requisição.
- Exclusão com `confirm()` e atualização da lista sem recarregar; trata o 204 sem corpo.
- Dados da API exibidos com `textContent`.
- Layout responsivo: no celular a tabela vira lista de cartões, sem rolagem horizontal; a navegação fica em uma barra inferior (Pontos / Cadastrar).
- Cartão de resumo com o total de pontos cadastrados.

## Interface (Figma)
Segue o protótipo **StockIn**: tema azul-marinho escuro (#0a1020), cartões com borda e brilho sutis, cartão de resumo em azul, campo de pesquisa com ícone, botões azuis com degradê, barra de navegação inferior e fonte Inter.
As telas de listagem, cadastro, edição e detalhe não existem no protótipo; foram criadas com os mesmos componentes (cartões, campos, botões e cores). As telas de login e o atalho "Scanner" não foram implementadas, pois não fazem parte do enunciado nem da API.
https://www.figma.com/design/4Gc9btq80CbLSDQ333dJ3E/Prototipo-media-fidelidade?node-id=0-1&p=f&t=oNmACve9vyAvNNwP-0

## Prints (Link)
https://docs.google.com/document/d/1Mnsd1Q4xDqYc5-WMdrkMhOmEoyUEqf5ddUgdYCtS-cY/edit?usp=sharing
