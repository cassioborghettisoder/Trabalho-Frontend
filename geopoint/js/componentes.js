// =====================================================================
// componentes.js — funções que montam partes da tela e devolvem elementos.
// Reaproveitadas por todas as páginas (carregar depois de api.js).
// =====================================================================

// Botão ou link com aparência de botão.
// opcoes: { href, variante ('secundario' | 'contorno' | 'perigo'), aoClicar }
function criarBotao(texto, { href, variante, aoClicar } = {}) {
  const botao = document.createElement(href ? 'a' : 'button');
  botao.className = 'botao' + (variante ? ` botao-${variante}` : '');
  botao.textContent = texto;
  if (href) botao.href = href;
  else botao.type = 'button';
  if (aoClicar) botao.addEventListener('click', aoClicar);
  return botao;
}

// Célula da tabela com rótulo (usado no layout de cartões no celular)
function criarCelula(rotulo, conteudo, classe = '') {
  const td = document.createElement('td');
  td.dataset.label = rotulo;
  if (classe) td.className = classe;
  if (typeof conteudo === 'string') td.textContent = conteudo;
  else td.appendChild(conteudo);
  return td;
}

// Uma linha da tabela de pontos, com os botões Ver, Editar e Excluir.
// textContent (e não innerHTML) garante que dados da API nunca virem HTML.
function criarLinhaPonto(ponto, { aoExcluir }) {
  const linha = document.createElement('tr');

  const link = document.createElement('a');
  link.className = 'nome';
  link.href = `ponto.html?id=${encodeURIComponent(ponto.id)}`;
  link.textContent = ponto.name;

  const celulaDescricao = criarCelula('Descrição', ponto.description || '—', 'col-descricao');
  celulaDescricao.title = ponto.description || '';

  const acoes = document.createElement('div');
  acoes.className = 'acoes';
  acoes.append(
    criarBotao('Ver', { href: `ponto.html?id=${encodeURIComponent(ponto.id)}`, variante: 'contorno' }),
    criarBotao('Editar', { href: `formulario.html?id=${encodeURIComponent(ponto.id)}`, variante: 'secundario' }),
    criarBotao('Excluir', { variante: 'perigo', aoClicar: () => aoExcluir(ponto) })
  );
  const celulaAcoes = criarCelula('Ações', acoes, 'acoes');

  linha.append(
    criarCelula('Nome', link),
    celulaDescricao,
    criarCelula('Latitude', String(ponto.latitude)),
    criarCelula('Longitude', String(ponto.longitude)),
    celulaAcoes
  );
  return linha;
}

// Ícone SVG simples a partir de caminhos (traço da cor do texto)
function criarIcone(caminhos) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  caminhos.forEach((d) => {
    const caminho = document.createElementNS(ns, 'path');
    caminho.setAttribute('d', d);
    svg.appendChild(caminho);
  });
  return svg;
}

// Barra de navegação inferior presente em todas as telas.
// paginaAtiva: 'lista' | 'novo' | '' (nenhum link destacado)
function montarNavbar(paginaAtiva = '') {
  const barra = document.getElementById('navbar');
  const links = [
    { chave: 'lista', texto: 'Pontos', href: 'index.html', icone: ['M3 11l9-8 9 8', 'M5 10v10h14V10', 'M10 20v-5h4v5'] },
    {
      chave: 'novo', texto: 'Cadastrar', href: 'formulario.html',
      icone: ['M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z', 'M12 8v8', 'M8 12h8']
    }
  ];

  barra.replaceChildren(
    ...links.map(({ chave, texto, href, icone }) => {
      const a = document.createElement('a');
      a.href = href;
      const rotulo = document.createElement('span');
      rotulo.textContent = texto;
      a.append(criarIcone(icone), rotulo);
      if (chave === paginaAtiva) {
        a.classList.add('ativo');
        a.setAttribute('aria-current', 'page');
      }
      return a;
    })
  );
}
