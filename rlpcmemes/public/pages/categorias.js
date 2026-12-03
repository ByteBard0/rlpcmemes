import { $, api, element, vazio, erro } from '../js/comum.js';

function cardCategoria(category) {
  const col = element('div', 'col-sm-6 col-lg-4');
  const link = element('a', 'card card-body text-decoration-none p-4');
  link.href = '/catalogo.html?' + new URLSearchParams({ categoria: category.name });
  link.append(element('h2', 'h5', category.name), element('span', 'text-secondary', category.count + ' vídeo(s)'));
  col.append(link);
  return col;
}

async function carregar() {
  try {
    const categories = await api('/api/categorias');
    $('#status').textContent = categories.length + ' categoria(s) disponível(is).';
    if (!categories.length) return vazio($('#categorias'), 'Nenhuma categoria disponível.', null);
    $('#categorias').append(...categories.map(cardCategoria));
  } catch (error) {
    erro(error);
  }
}

carregar();
