// Mapa da jornada: 50 etapas em zigue-zague, com visual por tema.

const L = 400;                 // largura do desenho
const TOPO = 70, LINHA = 100;  // margem e distância entre fileiras
const POR_LINHA = 5;
const XS = [60, 130, 200, 270, 340];

function posicao(etapa) {
  const i = etapa - 1, fila = Math.floor(i / POR_LINHA), col = i % POR_LINHA;
  return { x: fila % 2 ? XS[POR_LINHA - 1 - col] : XS[col], y: TOPO + fila * LINHA };
}

function caminho(total) {
  let d = '';
  for (let e = 1; e <= total; e++) {
    const p = posicao(e);
    if (e === 1) { d += `M${p.x} ${p.y}`; continue; }
    const ant = posicao(e - 1);
    if (ant.y === p.y) d += ` Q${(ant.x + p.x) / 2} ${p.y + (e % 2 ? 16 : -16)} ${p.x} ${p.y}`;
    else {
      const lado = ant.x > L / 2 ? L - 4 : 4;
      d += ` C${lado} ${ant.y} ${lado} ${p.y} ${p.x} ${p.y}`;
    }
  }
  return d;
}

// Enfeites entre as fileiras (posições fixas para não mudar a cada visita).
function enfeites(tema, filas) {
  const out = [];
  for (let f = 0; f < filas; f++) {
    const y = TOPO + f * LINHA + LINHA / 2;
    const x = [110, 290, 200, 160, 250][f % 5];
    if (f === filas - 1) break;
    if (tema === 'guerreiro') {
      if (f % 3 === 1) out.push(`<g transform="translate(${x} ${y})"><ellipse rx="34" ry="12" fill="#3a3566"/><ellipse rx="26" ry="8" fill="none" stroke="#f28c28" stroke-width="2" stroke-dasharray="4 4"/></g>`);
      else out.push(`<g transform="translate(${x} ${y + 10})"><path d="M-40 0 L-14 -34 L0 -18 L16 -40 L44 0Z" fill="#3a3566"/><path d="M-14 -34 L-6 -24 L-20 -26Z M16 -40 L24 -30 L10 -30Z" fill="#e8e6ff"/></g>`);
      out.push(`<path transform="translate(${L - x} ${y - 6})" d="M0 -10 L-5 2 L1 2 L-3 12 L7 -2 L1 -2 L4 -10Z" fill="#ffd166" opacity=".8"/>`);
    } else {
      if (f % 3 === 2) out.push(`<ellipse cx="${x}" cy="${y}" rx="44" ry="15" fill="#a9d8ee"/><ellipse cx="${x - 10}" cy="${y - 3}" rx="14" ry="3" fill="#d8f0fa"/>`);
      else out.push(`<g transform="translate(${x} ${y + 8})"><rect x="-3" y="-6" width="6" height="14" rx="2" fill="#8a5a36"/><circle cy="-16" r="15" fill="#7cc47f"/><circle cx="-9" cy="-10" r="10" fill="#6ab56e"/><circle cx="9" cy="-10" r="10" fill="#8fd18f"/></g>`);
      out.push(`<g transform="translate(${L - x} ${y - 4})" fill="#f6a5c0"><circle r="4"/><circle cx="7" r="4"/><circle cx="3.5" cy="-6" r="4"/><circle cx="3.5" cy="-2" r="2.5" fill="#ffe27a"/></g>`);
    }
  }
  return out.join('');
}

// href(etapa) → link do exercício. Retorna o HTML do mapa.
export function mapa({ total = 50, etapaAtual, concluidas, tema, mascote, href }) {
  const filas = Math.ceil(total / POR_LINHA);
  const altura = TOPO * 2 + (filas - 1) * LINHA;
  const feitas = new Set(concluidas);
  const marco = tema === 'guerreiro' ? '💎' : '🎁';
  const nos = [];
  for (let e = 1; e <= total; e++) {
    const p = posicao(e);
    const estilo = `left:${(p.x / L) * 100}%;top:${(p.y / altura) * 100}%`;
    const ehMarco = e % 10 === 0;
    const estado = feitas.has(e) ? 'feita' : e === etapaAtual ? 'atual' : e < etapaAtual ? 'feita' : 'bloqueada';
    const icone = e === total ? '🏆' : ehMarco ? (estado === 'feita' ? '⭐' : marco) : '';
    const conteudo = `${icone ? `<span class="no-icone">${icone}</span>` : ''}<span class="no-num">${e}</span>`;
    const rotulo = `Etapa ${e}${estado === 'feita' ? ', concluída' : estado === 'bloqueada' ? ', bloqueada' : ', etapa atual'}`;
    const classes = `no ${estado} ${ehMarco ? 'marco' : ''}`;
    nos.push(estado === 'bloqueada'
      ? `<span class="${classes}" style="${estilo}" aria-label="${rotulo}">${conteudo}</span>`
      : `<a class="${classes}" style="${estilo}" href="${href(e)}" aria-label="${rotulo}" ${estado === 'atual' ? 'id="no-atual"' : ''}>${conteudo}</a>`);
  }
  const pa = posicao(Math.min(etapaAtual, total));
  const mascoteHtml = mascote
    ? `<img class="no-mascote mascote-anima" src="${mascote}" alt="" style="left:${(pa.x / L) * 100}%;top:${(pa.y / altura) * 100}%">`
    : '';
  const ini = posicao(1);
  return `
    <div class="mapa mapa-${tema}" style="aspect-ratio:${L}/${altura}">
      <svg viewBox="0 0 ${L} ${altura}" preserveAspectRatio="none" aria-hidden="true">
        ${enfeites(tema, filas)}
        <path d="${caminho(total)}" class="trilha-fundo"/>
        <path d="${caminho(total)}" class="trilha"/>
        <text x="${ini.x}" y="${ini.y - 32}" text-anchor="middle" class="mapa-texto">Início</text>
      </svg>
      ${nos.join('')}
      ${mascoteHtml}
    </div>`;
}
