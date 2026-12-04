import { $, dados, salvar, element, vazio, avisar } from '../js/comum.js';

function cardColecao(collection) {
  const col = element('div', 'col-sm-6 col-lg-4');
  const article = element('article', 'card h-100');
  const body = element('div', 'card-body p-4');
  const link = element('a', 'btn btn-outline-primary', 'Abrir coleção');
  link.href = '/colecao.html?' + new URLSearchParams({ id: collection.id });
  body.append(element('h2', 'h5', collection.name), element('p', 'text-secondary', collection.videos.length + ' vídeo(s)'), link);
  article.append(body);
  col.append(article);
  return col;
}

function renderizar() {
  const collections = dados().colecoes;
  const container = $('#colecoes');
  $('#status').textContent = collections.length + ' coleção(ões).';
  container.replaceChildren();
  if (!collections.length) return vazio(container, 'Crie sua primeira coleção usando o formulário acima.', null);
  container.append(...collections.map(cardColecao));
}

$('#criar').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#nome').value.trim();
  if (!name) return avisar('Digite um nome para a coleção.');

  const data = dados();
  if (data.colecoes.some(item => item.name.toLowerCase() === name.toLowerCase())) return avisar('Já existe uma coleção com esse nome.');

  const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  data.colecoes.push({ id, name, videos: [] });
  if (salvar(data)) {
    $('#criar').reset();
    renderizar();
    avisar('Coleção criada. Abra um vídeo para adicioná-lo.');
  }
});

window.addEventListener('storage', renderizar);
renderizar();
