// Leitura em voz alta com Web Speech API (speechSynthesis).
import { obterConfig, salvarConfig } from './progresso.js?v=0.1.0-alpha.4';

const PADRAO = { ativo: false, voz: '', velocidade: 0.9 };
const sintese = 'speechSynthesis' in window ? window.speechSynthesis : null;

export const suportado = !!sintese;

export function config() {
  return obterConfig('audio', PADRAO);
}

export function salvar(mudancas) {
  const nova = { ...config(), ...mudancas };
  salvarConfig('audio', nova);
  aplicarClasse();
  return nova;
}

export function ativo() {
  return suportado && config().ativo;
}

export function alternar() {
  const novo = !config().ativo;
  if (!novo) parar();
  return salvar({ ativo: novo }).ativo;
}

export function aplicarClasse() {
  document.body.classList.toggle('audio-on', ativo());
}

// Vozes em português (pt-BR primeiro). As vozes podem carregar depois.
export function vozes() {
  if (!sintese) return Promise.resolve([]);
  const filtrar = () => sintese.getVoices()
    .filter(v => v.lang.toLowerCase().startsWith('pt'))
    .sort((a, b) => (b.lang === 'pt-BR') - (a.lang === 'pt-BR'));
  const lista = filtrar();
  if (lista.length) return Promise.resolve(lista);
  return new Promise(resolve => {
    const fim = () => resolve(filtrar());
    sintese.addEventListener('voiceschanged', fim, { once: true });
    setTimeout(fim, 1500);
  });
}

export async function falar(texto) {
  if (!sintese || !texto) return;
  parar();
  const { voz, velocidade } = config();
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = 'pt-BR';
  fala.rate = Number(velocidade) || 1;
  const lista = await vozes();
  const escolhida = lista.find(v => v.voiceURI === voz) || lista[0];
  if (escolhida) fala.voice = escolhida;
  sintese.speak(fala);
}

export function parar() {
  if (sintese) sintese.cancel();
}

// Cria um botão ▶️ que lê o texto. Só aparece com o modo áudio ligado (CSS).
export function botaoOuvir(texto) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn-icone ouvir';
  b.title = 'Ouvir';
  b.setAttribute('aria-label', 'Ouvir');
  b.textContent = '▶️';
  b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); falar(texto); });
  return b;
}
