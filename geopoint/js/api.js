// =====================================================================
// api.js — toda conversa com a GeoPoint API fica concentrada aqui.
// As páginas só chamam estas funções, sem saber detalhes de fetch/URL.
// =====================================================================
const API_URL = 'http://localhost:8080'; // única definição da URL base
const RECURSO = '/api/points';

async function requisicao(caminho, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opcoes
    });
  } catch {
    throw new Error(`Não foi possível conectar à API em ${API_URL}. Ela está rodando?`);
  }

  // fetch NÃO lança erro em 400/404/500 -> precisamos verificar resposta.ok
  if (!resposta.ok) {
    const corpo = await resposta.json().catch(() => ({}));
    const detalhes = Array.isArray(corpo.errors) ? corpo.errors.join(', ') : '';
    throw new Error(corpo.message || corpo.erro || detalhes || `Erro ${resposta.status}`);
  }

  // DELETE devolve 204 (sem corpo): não pode chamar resposta.json()
  if (resposta.status === 204) return null;
  return resposta.json();
}

const listarPontos = () => requisicao(RECURSO);

const buscarPonto = (id) => requisicao(`${RECURSO}/${encodeURIComponent(id)}`);

const criarPonto = (ponto) =>
  requisicao(RECURSO, { method: 'POST', body: JSON.stringify(ponto) });

const atualizarPonto = (id, ponto) =>
  requisicao(`${RECURSO}/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(ponto) });

const excluirPonto = (id) =>
  requisicao(`${RECURSO}/${encodeURIComponent(id)}`, { method: 'DELETE' });

// ---------- Utilitários usados pelas páginas ----------

// Lê um parâmetro da URL. Ex.: ponto.html?id=abc -> lerParametro('id') === 'abc'
function lerParametro(nome) {
  return new URLSearchParams(window.location.search).get(nome);
}

// Mostra ou esconde um elemento
function mostrar(elemento, visivel) {
  elemento.classList.toggle('escondido', !visivel);
}

// Exibe (ou limpa, se o texto for vazio) uma mensagem de aviso
function mostrarMensagem(elemento, texto) {
  elemento.textContent = texto;
  mostrar(elemento, Boolean(texto));
}

// Link para ver as coordenadas no OpenStreetMap (sem biblioteca de mapa)
function urlMapa(latitude, longitude) {
  return `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;
}
