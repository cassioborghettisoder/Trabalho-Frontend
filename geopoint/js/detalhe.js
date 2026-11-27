// =====================================================================
// detalhe.js — READ (um ponto) + DELETE
// URL esperada: ponto.html?id=<uuid>
// =====================================================================
montarNavbar('');

const id = lerParametro('id');

const elCarregando = document.getElementById('carregando');
const secaoErro = document.getElementById('secao-erro');
const elErro = document.getElementById('erro');
const secaoDetalhe = document.getElementById('secao-detalhe');
const linkMapa = document.getElementById('link-mapa');

let ponto = null;

function mostrarErro(mensagem) {
  elErro.textContent = mensagem;
  mostrar(secaoErro, true);
}

function preencherTela() {
  document.title = `${ponto.name} · GeoPoint`;
  document.getElementById('nome').textContent = ponto.name;
  document.getElementById('descricao').textContent = ponto.description || '—';
  document.getElementById('latitude').textContent = ponto.latitude;
  document.getElementById('longitude').textContent = ponto.longitude;
  document.getElementById('codigo').textContent = ponto.id;
  linkMapa.href = urlMapa(ponto.latitude, ponto.longitude);
  document.getElementById('btn-editar').href = `formulario.html?id=${encodeURIComponent(ponto.id)}`;
  mostrar(secaoDetalhe, true);
}

async function carregar() {
  if (!id) {
    mostrar(elCarregando, false);
    mostrarErro('Nenhum ponto informado na URL.');
    return;
  }
  try {
    ponto = await buscarPonto(id);
    preencherTela();
  } catch (e) {
    mostrarErro(e.message);
  } finally {
    mostrar(elCarregando, false);
  }
}

document.getElementById('btn-excluir').addEventListener('click', async () => {
  if (!confirm(`Excluir "${ponto.name}"?`)) return;
  try {
    await excluirPonto(id);
    window.location.href = 'index.html';
  } catch (e) {
    alert(`Erro ao excluir: ${e.message}`);
  }
});

carregar();
