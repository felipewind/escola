// Recompensas dos temas: acessórios da Capivara; poder, transformações e cristais do Guerreiro.
// Tudo é calculado a partir do progresso (pontos e marcos), sem dados extras salvos.
import * as progresso from './progresso.js?v=0.1.0-rc.1';

export const JORNADAS = [
  { id: '3ano-ferias/matematica', nome: '3º ano · Matemática', cor: '#3fa9f5', claro: '#bfe6ff' },
  { id: '3ano-ferias/portugues', nome: '3º ano · Português', cor: '#2ecc71', claro: '#c4f5d6' },
  { id: '6ano-ferias/matematica', nome: '6º ano · Matemática', cor: '#9b59b6', claro: '#e3c8f5' },
  { id: '6ano-ferias/portugues', nome: '6º ano · Português', cor: '#e84a5f', claro: '#ffc9d1' },
];

// ---------- Capivara ----------

export const ACESSORIOS = [
  { id: 'flor', nome: 'Flor na orelha', emoji: '🌸', marcos: 1,
    svg: '<g transform="translate(140 58)"><circle cx="0" cy="-6" r="5" fill="#ff8fab"/><circle cx="6" cy="-1" r="5" fill="#ff8fab"/><circle cx="4" cy="6" r="5" fill="#ff8fab"/><circle cx="-4" cy="6" r="5" fill="#ff8fab"/><circle cx="-6" cy="-1" r="5" fill="#ff8fab"/><circle r="3.5" fill="#ffd166"/></g>' },
  { id: 'oculos', nome: 'Óculos de sol', emoji: '🕶️', marcos: 2,
    svg: '<path d="M93 85h14M71 82l-10-4M129 82l10-4" stroke="#22223b" stroke-width="3" fill="none"/><circle cx="82" cy="85" r="11" fill="#22223b"/><circle cx="118" cy="85" r="11" fill="#22223b"/><path d="M76 80l5-3M112 80l5-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>' },
  { id: 'cachecol', nome: 'Cachecol listrado', emoji: '🧣', marcos: 4,
    svg: '<path d="M64 124q36 16 72 0v12q-36 16-72 0z" fill="#e84a5f"/><path d="M80 130v12M100 133v12M120 130v12" stroke="#fff" stroke-width="4" opacity=".7"/><rect x="118" y="134" width="13" height="26" rx="4" fill="#e84a5f"/>' },
  { id: 'chapeu', nome: 'Chapéu de palha', emoji: '👒', marcos: 6, cabeca: true,
    svg: '<ellipse cx="100" cy="62" rx="56" ry="10" fill="#e9c46a"/><path d="M72 62Q72 30 100 30Q128 30 128 62z" fill="#f4d58d"/><rect x="72" y="50" width="56" height="8" fill="#5bb5a2"/>' },
  { id: 'medalha', nome: 'Medalha de ouro', emoji: '🏅', marcos: 9,
    svg: '<path d="M84 126l16 20 16-20" stroke="#3fa9f5" stroke-width="5" fill="none"/><circle cx="100" cy="152" r="11" fill="#ffd166" stroke="#e0a800" stroke-width="3"/><path d="M100 146l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z" fill="#e0a800"/>' },
  { id: 'coroa', nome: 'Coroa de capivara rainha', emoji: '👑', marcos: 12, cabeca: true,
    svg: '<path d="M70 62l6-28 13 16 11-24 11 24 13-16 6 28z" fill="#ffd166" stroke="#e0a800" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="46" r="4" fill="#e84a5f"/><circle cx="82" cy="54" r="3" fill="#3fa9f5"/><circle cx="118" cy="54" r="3" fill="#2ecc71"/>' },
  { id: 'brilhos', nome: 'Brilho de estrela', emoji: '✨', marcos: 16,
    svg: '<g fill="#ffd166"><path d="M26 70l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M174 40l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M168 120l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g>' },
];

const LARANJA = '<g transform="translate(100 52)"><ellipse cx="0" cy="0" rx="16" ry="11" fill="#ff9f1c"/><path d="M-2-10q4-8 10-6" stroke="#3c8d2f" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="9" cy="-13" rx="6" ry="3" fill="#5cb84a"/></g>';

function svgCapivara(marcos) {
  const tem = ACESSORIOS.filter(a => marcos >= a.marcos);
  const cabeca = tem.filter(a => a.cabeca).at(-1);
  const resto = tem.filter(a => !a.cabeca).map(a => a.svg).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <ellipse cx="100" cy="178" rx="70" ry="10" fill="#000" opacity=".12"/>
  <ellipse cx="100" cy="128" rx="68" ry="48" fill="#b07a4f"/>
  <ellipse cx="100" cy="140" rx="42" ry="28" fill="#c99467"/>
  <rect x="52" y="158" width="18" height="20" rx="8" fill="#8f5f3a"/>
  <rect x="130" y="158" width="18" height="20" rx="8" fill="#8f5f3a"/>
  <rect x="58" y="62" width="84" height="70" rx="34" fill="#b07a4f"/>
  <ellipse cx="66" cy="62" rx="10" ry="9" fill="#8f5f3a"/>
  <ellipse cx="134" cy="62" rx="10" ry="9" fill="#8f5f3a"/>
  <rect x="70" y="92" width="60" height="38" rx="19" fill="#9a6843"/>
  <ellipse cx="88" cy="104" rx="4" ry="3" fill="#3a2414"/>
  <ellipse cx="112" cy="104" rx="4" ry="3" fill="#3a2414"/>
  <circle cx="82" cy="84" r="6" fill="#2b1a0e"/>
  <circle cx="118" cy="84" r="6" fill="#2b1a0e"/>
  <circle cx="84" cy="82" r="2" fill="#fff"/>
  <circle cx="120" cy="82" r="2" fill="#fff"/>
  <path d="M92 118q8 6 16 0" stroke="#3a2414" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="70" cy="110" rx="7" ry="4" fill="#f4a3a3" opacity=".7"/>
  <ellipse cx="130" cy="110" rx="7" ry="4" fill="#f4a3a3" opacity=".7"/>
  ${resto}${cabeca ? cabeca.svg : LARANJA}
</svg>`;
}

// ---------- Guerreiro ----------

export const TRANSFORMACOES = [
  { nome: 'Aprendiz', marcos: 0, aura: ['#7fd6ff', '#3fa9f5'], cabelo: '#22223b' },
  { nome: 'Faísca Verde', marcos: 2, aura: ['#a8f7c4', '#2ecc71'], cabelo: '#1f4d3c' },
  { nome: 'Tempestade Violeta', marcos: 5, aura: ['#dcb8ff', '#8e44ad'], cabelo: '#3b1f63' },
  { nome: 'Chama Rubi', marcos: 9, aura: ['#ffb0a3', '#e84a5f'], cabelo: '#7a1526' },
  { nome: 'Cristal Prateado', marcos: 14, aura: ['#ffffff', '#8fd3ff'], cabelo: '#c9d3e6' },
  { nome: 'Lenda das Estrelas', marcos: 20, aura: ['#fff3b0', '#ff7ad9'], cabelo: '#f4f6ff' },
];

export const GOLPES = {
  3: 'Rajada Trovão Azul!',
  5: 'Punho do Cometa!',
  8: 'Vórtice de Estrelas!',
  12: 'Furacão de Cristal!',
};
export const SEQUENCIA_CAPIVARA = {
  3: 'Três seguidas! Que capivara animada!',
  5: 'Cinco seguidas! Hora do mergulho da vitória!',
  8: 'Oito seguidas! A lagoa inteira está aplaudindo!',
  12: 'Doze seguidas! Capivara campeã!',
};

export function transformacao(marcos) {
  return TRANSFORMACOES.filter(t => marcos >= t.marcos).at(-1);
}

function svgGuerreiro(marcos) {
  const t = transformacao(marcos);
  const [a1, a2] = t.aura;
  const c = t.cabelo;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <defs><radialGradient id="aura" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="${a1}" stop-opacity=".95"/><stop offset=".7" stop-color="${a2}" stop-opacity=".4"/><stop offset="1" stop-color="${a2}" stop-opacity="0"/></radialGradient></defs>
  <path d="M100 8l14 30 22-18 2 30 28-8-12 28 26 10-24 16 18 22-28 2 4 30-26-14-14 26-14-26-26 14 4-30-28-2 18-22-24-16 26-10-12-28 28 8 2-30 22 18z" fill="url(#aura)"/>
  <path d="M58 70l8-34 14 22 6-34 14 26 14-28 6 34 16-20 4 34 14-8-10 30H56z" fill="${c}"/>
  <rect x="68" y="62" width="64" height="62" rx="26" fill="#f2c79b"/>
  <path d="M68 74l14-12h36l14 12-6-18H74z" fill="${c}"/>
  <path d="M78 84l14 4M122 84l-14 4" stroke="#22223b" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="86" cy="94" rx="5" ry="6" fill="#22223b"/>
  <ellipse cx="114" cy="94" rx="5" ry="6" fill="#22223b"/>
  <circle cx="88" cy="92" r="1.8" fill="#fff"/>
  <circle cx="116" cy="92" r="1.8" fill="#fff"/>
  <path d="M90 110q10 7 20 0" stroke="#7a3b2e" stroke-width="3" fill="none" stroke-linecap="round"/>
  <rect x="64" y="68" width="72" height="8" rx="4" fill="#e84a5f"/>
  <path d="M136 72l18 6-16 4z" fill="#e84a5f"/>
  <path d="M60 124h80l10 50H50z" fill="#f28c28"/>
  <path d="M84 124l16 22 16-22" fill="#22223b"/>
  <rect x="56" y="150" width="88" height="10" rx="4" fill="#22223b"/>
  <circle cx="44" cy="140" r="12" fill="#f2c79b"/>
  <circle cx="156" cy="140" r="12" fill="#f2c79b"/>
  <path d="M60 128l-14 10M140 128l14 10" stroke="#f28c28" stroke-width="12" stroke-linecap="round"/>
</svg>`;
}

export function svgCristal(cor, claro, apagado = false) {
  return `<svg viewBox="0 0 40 48" class="cristal${apagado ? ' apagado' : ''}" aria-hidden="true"><path d="M20 2l16 14-16 30L4 16z" fill="${apagado ? '#8885' : cor}"/><path d="M20 2l16 14H4z" fill="${apagado ? '#aaa5' : claro}"/><path d="M20 16v30" stroke="#fff" stroke-opacity=".35" stroke-width="2"/></svg>`;
}

// ---------- Estado do perfil ----------

export function estado(perfil) {
  const marcosLista = (perfil.recompensas || []).filter(r => r.includes('/marco-'));
  const pontos = progresso.resumo(perfil.id).pontos;
  return { marcos: marcosLista.length, marcosLista, pontos, poder: pontos * 10 };
}

export function mascoteSvg(perfil, marcos = estado(perfil).marcos) {
  return perfil.tema === 'guerreiro' ? svgGuerreiro(marcos) : svgCapivara(marcos);
}

export function mascoteSrc(perfil, marcos) {
  return 'data:image/svg+xml,' + encodeURIComponent(mascoteSvg(perfil, marcos));
}

// Mensagem do que mudou ao ganhar um marco (de "antes" para "antes + 1").
export function novidadeMarco(perfil, antes) {
  const depois = antes + 1;
  if (perfil.tema === 'guerreiro') {
    const t = transformacao(depois);
    const msg = 'Você ganhou um cristal de poder! 💎';
    return t !== transformacao(antes) ? `${msg}<br>⚡ TRANSFORMAÇÃO! Agora você é <b>${t.nome}</b>!` : msg;
  }
  const novo = ACESSORIOS.find(a => a.marcos === depois);
  return novo
    ? `Você abriu um baú do tesouro! 🎁<br>A capivara ganhou: <b>${novo.emoji} ${novo.nome}</b>!`
    : 'Você abriu um baú do tesouro! 🎁';
}
