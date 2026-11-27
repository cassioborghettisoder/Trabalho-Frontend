// =====================================================================
// lista.js — READ (lista) + filtro local + DELETE
// =====================================================================
montarNavbar('lista');

const campoFiltro = document.getElementById('campo-filtro');
const elCarregando = document.getElementById('carregando');
const elErro = document.getElementById('erro');
const elVazio = document.getElementById('vazio');
const elContagem = document.getElementById('contagem');
const elTotal = document.getElementById('total');
const tabela = document.getElementById('tabela');
const corpoTabela = document.getElementById('corpo-tabela');

let pontos = []; // lista completa vinda da API

// Minúsculas e sem acentos: "Praça" é encontrada ao digitar "praca"
function normalizar(texto) {
  return (texto || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

// O filtro é feito aqui no frontend, porque a API não tem parâmetro de busca
function filtrarPontos() {
  const termo = normalizar(campoFiltro.value);
  if (!termo) return pontos;
  return pontos.filter(
    (p) => normalizar(p.name).includes(termo) || normalizar(p.description).includes(termo)
  );
}

function render() {
  const visiveis = filtrarPontos();
  elTotal.textContent = `${pontos.length} ${pontos.length === 1 ? 'ponto' : 'pontos'}`;
  corpoTabela.replaceChildren(
    ...visiveis.map((ponto) => criarLinhaPonto(ponto, { aoExcluir: handleExcluir }))
  );
  mostrar(tabela, visiveis.length > 0);
  mostrar(elVazio, visiveis.length === 0);
  elContagem.textContent =
    visiveis.length === pontos.length ? '' : `Mostrando ${visiveis.length} de ${pontos.length}`;
  mostrar(elContagem, visiveis.length !== pontos.length);
}

async function carregar() {
  mostrar(elCarregando, true);
  mostrar(elErro, false);
  try {
    pontos = await listarPontos();
    render();
  } catch (e) {
    mostrarMensagem(elErro, `Não foi possível carregar os pontos. ${e.message}`);
    elTotal.textContent = '—';
  } finally {
    mostrar(elCarregando, false);
  }
}

async function handleExcluir(ponto) {
  if (!confirm(`Excluir "${ponto.name}"?`)) return;
  try {
    await excluirPonto(ponto.id);
    pontos = pontos.filter((p) => p.id !== ponto.id); // atualiza sem recarregar
    render();
  } catch (e) {
    alert(`Erro ao excluir: ${e.message}`);
  }
}

campoFiltro.addEventListener('input', render);

carregar();
