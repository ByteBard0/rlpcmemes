import { $, dados, salvar, cards, chave, avisar } from '../js/comum.js';

function renderizar() {
  const history = dados().historico;
  $('#status').textContent = history.length + ' vídeo(s) no histórico.';
  $('#limpar').disabled = !history.length;
  cards($('#videos'), history, {
    history: true,
    empty: 'Você ainda não assistiu a nenhum vídeo.',
    remove(video) {
      const data = dados();
      data.historico = data.historico.filter(item => chave(item) !== chave(video));
      if (salvar(data)) renderizar();
    }
  });
}
$('#confirmar-limpeza').addEventListener('click', () => {
  const data = dados();
  data.historico = [];
  if (salvar(data)) {
    bootstrap.Modal.getInstance($('#confirmar')).hide();
    renderizar();
    avisar('Histórico limpo.');
  }
});
window.addEventListener('storage', renderizar);

renderizar();
