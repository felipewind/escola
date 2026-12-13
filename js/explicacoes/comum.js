// Peças compartilhadas pelas explicações animadas.
// As animações são só CSS: cada peça recebe um atraso (--d) em segundos.

export const PASSO = 0.18; // intervalo entre itens que aparecem

export function nomes(tema) {
  return tema === 'guerreiro'
    ? { item: 'esfera de energia', itens: 'esferas de energia', grupo: 'guerreiro', grupos: 'guerreiros' }
    : { item: 'laranjinha', itens: 'laranjinhas', grupo: 'capivara', grupos: 'capivaras' };
}

const SVG_ITEM = {
  capivara: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="22" r="15" fill="#f7931e"/><circle cx="15" cy="17" r="4" fill="#ffc46b" opacity=".8"/><path d="M20 8 q6 -6 11 -2 q-5 5 -11 2z" fill="#5bb55b"/><rect x="19" y="5" width="2.5" height="6" rx="1" fill="#7a5230"/></svg>`,
  guerreiro: `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#7fd6ff" opacity=".35"/><circle cx="20" cy="20" r="13" fill="#3fa9f5"/><circle cx="20" cy="20" r="7" fill="#e9f8ff"/><circle cx="16" cy="15" r="2.5" fill="#fff"/></svg>`,
};

// Um item (laranjinha ou esfera). classe: 'entra' (aparece) ou 'sai' (vai embora).
export function item(tema, d, classe = 'entra', rotulo = '') {
  return `<span class="item anim-${classe}" style="--d:${d.toFixed(2)}s">${SVG_ITEM[tema] || SVG_ITEM.capivara}${rotulo ? `<b>${rotulo}</b>` : ''}</span>`;
}

export function aparece(html, d, tag = 'div', classe = '') {
  return `<${tag} class="anim-entra ${classe}" style="--d:${d.toFixed(2)}s">${html}</${tag}>`;
}

// Lista de frases que aparecem uma depois da outra.
export function passos(linhas, inicio, intervalo = 1.6) {
  return `<ol class="passos">${linhas.map((l, i) => aparece(l, inicio + i * intervalo, 'li')).join('')}</ol>`;
}

const CASAS = ['unidades', 'dezenas', 'centenas', 'unidades de milhar', 'dezenas de milhar'];
export const casa = i => CASAS[i] || 'casa seguinte';

// Conta armada (em pé). digitosRes: [{v, d}] da direita para a esquerda; marcas: {coluna: {v, d}} acima.
export function contaArmada(a, b, simbolo, digitosRes, marcas = {}) {
  const largura = Math.max(String(a).length, String(b).length, digitosRes.length) + 1;
  const linha = (txt, pre = '') => {
    const s = String(txt).padStart(largura - pre.length, ' ');
    return (pre + s).split('').map(c => `<span>${c.trim()}</span>`).join('');
  };
  const topo = Array.from({ length: largura }, (_, i) => {
    const col = largura - 1 - i;
    const m = marcas[col];
    return `<span class="marca-conta">${m ? aparece(m.v, m.d, 'i') : ''}</span>`;
  }).join('');
  const res = Array.from({ length: largura }, (_, i) => {
    const r = digitosRes[largura - 1 - i];
    return `<span>${r ? aparece(r.v, r.d, 'i') : ''}</span>`;
  }).join('');
  return `<div class="conta-armada" style="--cols:${largura}">
    ${topo}${linha(a)}${linha(b, simbolo)}<hr>${res}</div>`;
}

// Gera {d} sequencial a partir de um início.
export function relogio(inicio = 0.3) {
  let t = inicio;
  return (passo = PASSO) => { const atual = t; t += passo; return atual; };
}
