// Explicação animada da soma.
import { nomes, item, aparece, passos, contaArmada, casa, relogio } from './comum.js?v=0.1.0-alpha.4';

export function explicar({ a, b, tema }) {
  const n = nomes(tema);
  const total = a + b;
  if (total <= 25) {
    const t = relogio();
    const grupoA = Array.from({ length: a }, () => item(tema, t())).join('');
    t(0.5);
    const grupoB = Array.from({ length: b }, () => item(tema, t())).join('');
    const tJ = t(0.8);
    const juntos = Array.from({ length: total }, (_, i) => item(tema, t(0.25), 'entra', i + 1)).join('');
    const fim = t(0.4);
    const fala = `Temos ${a} ${n.itens} e chegam mais ${b}. Juntando tudo e contando, ficamos com ${total}. Então ${a} mais ${b} é igual a ${total}.`;
    return {
      fala,
      html: `
        <p>Temos <b>${a}</b> ${n.itens} e chegam mais <b>${b}</b>.</p>
        <div class="grupos"><div class="grupo">${grupoA}</div><span class="sinal">+</span><div class="grupo">${grupoB}</div></div>
        ${aparece('<p>Juntando tudo e contando um por um:</p>', tJ)}
        <div class="grupo juntos">${juntos}</div>
        ${aparece(`<p class="resultado">${a} + ${b} = ${total}</p>`, fim)}`,
    };
  }
  // Conta armada, casa por casa, com "vai 1".
  const da = String(a).split('').reverse().map(Number);
  const db = String(b).split('').reverse().map(Number);
  const cols = Math.max(da.length, db.length);
  const linhas = [], digitos = [], marcas = {};
  let vai = 0, d = 1;
  for (let i = 0; i < cols; i++, d += 1.6) {
    const x = da[i] || 0, y = db[i] || 0, s = x + y + vai;
    const parcela = vai ? `${x} + ${y} + ${vai} (que veio)` : `${x} + ${y}`;
    const novoVai = s >= 10 ? 1 : 0;
    linhas.push(`<b>${casa(i)}:</b> ${parcela} = ${s}.` + (novoVai && i < cols - 1 ? ` Escreve ${s % 10} e vai 1.` : ''));
    if (novoVai && i < cols - 1) { digitos.push({ v: s % 10, d }); marcas[i + 1] = { v: '1', d }; }
    else if (i === cols - 1) { String(s).split('').reverse().forEach(c => digitos.push({ v: c, d })); }
    else digitos.push({ v: s, d });
    vai = novoVai;
  }
  const fim = 1 + cols * 1.6;
  return {
    fala: `Vamos armar a conta e somar casa por casa, começando pelas unidades. ${linhas.map(l => l.replace(/<[^>]+>/g, '')).join(' ')} O resultado é ${total}.`,
    html: `
      <p>Armamos a conta e somamos <b>casa por casa</b>, da direita para a esquerda.</p>
      ${contaArmada(a, b, '+', digitos, marcas)}
      ${passos(linhas, 1)}
      ${aparece(`<p class="resultado">${a} + ${b} = ${total}</p>`, fim)}`,
  };
}
