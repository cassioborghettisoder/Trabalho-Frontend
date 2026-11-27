// =====================================================================
// formulario.js — CREATE e UPDATE na MESMA página.
//   formulario.html        -> modo cadastro (POST)
//   formulario.html?id=... -> modo edição   (PUT)
// =====================================================================
const id = lerParametro('id');
const editando = Boolean(id);
montarNavbar(editando ? '' : 'novo');

const form = document.getElementById('form-ponto');
const titulo = document.getElementById('titulo');
const elCarregando = document.getElementById('carregando');
const secaoErroCarga = document.getElementById('secao-erro-carga');
const elErroCarga = document.getElementById('erro-carga');
const elErroForm = document.getElementById('erro-form');
const secaoForm = document.getElementById('secao-form');
const btnSalvar = document.getElementById('btn-salvar');
const textoBotao = editando ? 'Salvar alterações' : 'Cadastrar';

const CAMPOS = ['name', 'description', 'latitude', 'longitude'];

// ---------- Leitura e validação ----------

function lerFormulario() {
  return {
    name: form.elements.name.value.trim(),
    description: form.elements.description.value.trim(),
    latitude: form.elements.latitude.value.trim(),
    longitude: form.elements.longitude.value.trim()
  };
}

// Aceita vírgula ou ponto decimal (ex.: -28,2825 ou -28.2825)
function paraNumero(texto) {
  return Number(texto.replace(',', '.'));
}

function validarCoordenada(texto, minimo, maximo, rotulo) {
  if (texto === '') return `${rotulo} é obrigatória.`;
  const numero = paraNumero(texto);
  if (Number.isNaN(numero)) return `${rotulo} deve ser um número (ex.: -28.2825).`;
  if (numero < minimo || numero > maximo) return `${rotulo} deve estar entre ${minimo} e ${maximo}.`;
  return '';
}

// Devolve um objeto { campo: 'mensagem' } só com os campos inválidos
function validar(dados) {
  const erros = {};
  if (!dados.name) erros.name = 'Informe o nome do ponto.';
  else if (dados.name.length > 100) erros.name = 'O nome pode ter no máximo 100 caracteres.';

  if (dados.description.length > 255) erros.description = 'A descrição pode ter no máximo 255 caracteres.';

  const erroLatitude = validarCoordenada(dados.latitude, -90, 90, 'Latitude');
  if (erroLatitude) erros.latitude = erroLatitude;
  const erroLongitude = validarCoordenada(dados.longitude, -180, 180, 'Longitude');
  if (erroLongitude) erros.longitude = erroLongitude;
  return erros;
}

function mostrarErrosDosCampos(erros) {
  CAMPOS.forEach((campo) => {
    const mensagem = erros[campo] || '';
    document.getElementById(`erro-${campo}`).textContent = mensagem;
    form.elements[campo].setAttribute('aria-invalid', String(Boolean(mensagem)));
  });
}

// Objeto pronto para a API: sem id, com latitude/longitude como número
function montarPayload(dados) {
  return {
    name: dados.name,
    description: dados.description,
    latitude: paraNumero(dados.latitude),
    longitude: paraNumero(dados.longitude)
  };
}

// ---------- Carga inicial ----------

function preencherFormulario(ponto) {
  form.elements.name.value = ponto.name ?? '';
  form.elements.description.value = ponto.description ?? '';
  form.elements.latitude.value = ponto.latitude ?? '';
  form.elements.longitude.value = ponto.longitude ?? '';
}

async function iniciar() {
  btnSalvar.textContent = textoBotao;

  if (!editando) {
    mostrar(secaoForm, true);
    return;
  }

  titulo.textContent = 'Editar ponto';
  document.title = 'Editar ponto · GeoPoint';
  mostrar(elCarregando, true);
  try {
    preencherFormulario(await buscarPonto(id));
    mostrar(secaoForm, true);
  } catch (e) {
    elErroCarga.textContent = e.message;
    mostrar(secaoErroCarga, true);
  } finally {
    mostrar(elCarregando, false);
  }
}

// ---------- Envio ----------

form.addEventListener('submit', async (evento) => {
  evento.preventDefault(); // impede o navegador de recarregar a página
  mostrarMensagem(elErroForm, '');

  const dados = lerFormulario();
  const erros = validar(dados);
  mostrarErrosDosCampos(erros);
  if (Object.keys(erros).length > 0) {
    form.elements[Object.keys(erros)[0]].focus();
    return;
  }

  try {
    btnSalvar.disabled = true; // evita cadastro duplicado
    btnSalvar.textContent = 'Salvando...';
    const payload = montarPayload(dados);
    if (editando) await atualizarPonto(id, payload); // PUT
    else await criarPonto(payload);                  // POST
    window.location.href = 'index.html';
  } catch (e) {
    mostrarMensagem(elErroForm, e.message);
    btnSalvar.disabled = false;
    btnSalvar.textContent = textoBotao;
  }
});

iniciar();
