import { $, api, chave, dados, salvar, favorito, alternarFavorito, avisar, erro } from '../js/comum.js';

let video;
let lastSaved = 0;

function atualizarBotao() {
  const active = favorito(video);
  $('#favoritar').textContent = active ? 'Remover dos favoritos' : 'Favoritar';
  $('#favoritar').setAttribute('aria-pressed', String(active));
}

function registrar() {
  const player = $('#player');
  if (!video || !Number.isFinite(player.currentTime)) return;
  const data = dados();
  const item = {
    ...video,
    position: player.ended ? 0 : player.currentTime,
    duration: Number.isFinite(player.duration) ? player.duration : video.duration,
    watchedAt: new Date().toISOString()
  };
  data.historico = [item, ...data.historico.filter(v => chave(v) !== chave(video))].slice(0, 50);
  salvar(data);
}

function preencherDetalhes() {
  document.title = video.title + ' | RLPCmemes';
  $('#titulo').textContent = video.title;
  $('#categoria').textContent = video.category;
  $('#autor').textContent = video.author;
  $('#descricao').textContent = video.description;
  $('#licenca').textContent = video.license;
  $('#direitos').hidden = !video.license;
}

function configurarPlayer() {
  const player = $('#player');
  const previous = dados().historico.find(item => chave(item) === chave(video));

  player.poster = video.poster;
  player.addEventListener('loadedmetadata', () => {
    if (previous?.position > 0 && previous.position < player.duration - 5) player.currentTime = previous.position;
  });
  player.addEventListener('play', registrar);
  player.addEventListener('pause', registrar);
  player.addEventListener('ended', registrar);
  player.addEventListener('timeupdate', () => {
    if (!player.paused && Date.now() - lastSaved > 5000) {
      lastSaved = Date.now();
      registrar();
    }
  });
  player.addEventListener('error', () => erro(new Error('Não foi possível reproduzir este vídeo. Tente novamente ou escolha outro vídeo.')));
  window.addEventListener('pagehide', () => { if (player.currentTime > 0) registrar(); });
  player.src = video.url;
}

function configurarColecoes() {
  const collections = dados().colecoes;
  if (!collections.length) {
    $('#colecao').append(new Option('Crie uma coleção primeiro', ''));
    $('#adicionar').disabled = true;
    $('#colecao').disabled = true;
  } else {
    collections.forEach(collection => $('#colecao').append(new Option(collection.name, collection.id)));
  }

  $('#adicionar').addEventListener('click', () => {
    const data = dados();
    const collection = data.colecoes.find(item => item.id === $('#colecao').value);
    if (!collection) return avisar('Esta coleção não existe mais. Recarregue a página.');
    if (collection.videos.some(item => chave(item) === chave(video))) {
      $('#colecao-status').textContent = 'Este vídeo já está na coleção.';
      return;
    }
    collection.videos.push(video);
    if (salvar(data)) $('#colecao-status').textContent = 'Adicionado a ' + collection.name + '.';
  });
}

async function carregar() {
  const id = new URLSearchParams(location.search).get('id');
  if (!id) return erro(new Error('Selecione um vídeo na página inicial.'));

  try {
    video = (await api('/api/videos')).find(item => item.id === id);
    if (!video) throw new Error('Vídeo não encontrado. Volte ao catálogo.');

    preencherDetalhes();
    configurarPlayer();
    configurarColecoes();
    atualizarBotao();
    $('#favoritar').addEventListener('click', () => {
      alternarFavorito(video);
      atualizarBotao();
    });

    $('#detalhes').hidden = false;
    $('#status').textContent = 'Pronto para assistir. Aperte o play.';
  } catch (error) {
    erro(error);
  }
}

carregar();
