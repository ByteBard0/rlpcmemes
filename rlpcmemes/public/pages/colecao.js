import { $, dados, salvar, cards, chave, avisar } from '../js/comum.js';

const id = new URLSearchParams(location.search).get('id');

function renderizar() {
  const collection = dados().colecoes.find(item => item.id === id);
  if (!collection) {
    $('#renomear').hidden = true;
    $('#videos').replaceChildren();
    $('#titulo').textContent = 'Coleção não encontrada';
    $('#status').textContent = 'Volte para Coleções para criar ou abrir uma coleção.';
    return;
  }
  $('#renomear').hidden = false;
  $('#titulo').textContent = collection.name;
  document.title = collection.name + ' | RLPCmemes';
  $('#nome').value = collection.name;
  $('#status').textContent = collection.videos.length + ' vídeo(s) nesta coleção.';
  cards($('#videos'), collection.videos, {
    empty: 'Esta coleção está vazia. Abra um vídeo e use Adicionar à coleção.',
    remove(video) {
      const data = dados();
      const target = data.colecoes.find(item => item.id === id);
      if (!target) return renderizar();
      target.videos = target.videos.filter(item => chave(item) !== chave(video));
      if (salvar(data)) renderizar();
    }
  });
}
$('#renomear').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#nome').value.trim();
  if (!name) return avisar('Digite um nome para a coleção.');
  const data = dados();
  const target = data.colecoes.find(item => item.id === id);
  if (!target) return renderizar();
  if (data.colecoes.some(item => item.id !== id && item.name.toLowerCase() === name.toLowerCase())) return avisar('Já existe uma coleção com esse nome.');
  target.name = name;
  if (salvar(data)) { renderizar(); avisar('Nome atualizado.'); }
});
$('#confirmar-exclusao').addEventListener('click', () => {
  const data = dados();
  data.colecoes = data.colecoes.filter(item => item.id !== id);
  if (salvar(data)) location.href = '/colecoes.html';
});
window.addEventListener('storage', renderizar);

renderizar();
