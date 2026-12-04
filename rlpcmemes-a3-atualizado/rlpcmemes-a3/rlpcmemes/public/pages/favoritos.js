import { $, dados, cards } from '../js/comum.js';

function renderizar() {
  const term = $('#busca').value.trim().toLocaleLowerCase('pt-BR');
  const videos = dados().favoritos.filter(video => video.title.toLocaleLowerCase('pt-BR').includes(term));
  $('#status').textContent = videos.length + ' favorito(s).';
  cards($('#videos'), videos, { onFavorite: renderizar, empty: 'Nenhum favorito por aqui. Salve um vídeo no catálogo.' });
}
$('#busca').addEventListener('input', renderizar);
window.addEventListener('storage', renderizar);

renderizar();
