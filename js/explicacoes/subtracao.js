// Explicação animada da subtração.
import { nomes, item, aparece, passos, contaArmada, casa, relogio } from './comum.js?v=0.1.0-alpha.5';

export function explicar({ a, b, tema }) {
  const n = nomes(tema);
  const resto = a - b;
  if (a <= 30) {
    const t = relogio();
    const entram = Array.from({ length: a }, () => t(0.12));
    const tTira = t(0.6);
    // Os últimos b itens vão embora, um de cada vez.
    const itens = entram.map((d, i) => i < resto
      ? item(tema, d, 'entra', '')
      : `<span class="sai-wrap" style="--d2:${(tTira + (i - resto) * 0.3).toFixed(2)}s">${item(tema, d, 'entra')}</span>`).join('');
    const tConta = tTira + b * 0.3 + 0.4;
    const fala = `Temos ${a} ${n.itens}. Tiramos ${b}. Contando as que sobraram, ficamos com ${resto}. Então ${a} menos ${b} é igual a ${resto}.`;
    return {
      fala,
      html: `
        <p>Temos <b>${a}</b> ${n.itens}.</p>
        <div class="grupo">${itens}</div>
        ${aparece(`<p>Tiramos <b>${b}</b>. Quantas sobraram?</p>`, tTira)}
        ${aparece(`<p class="resultado">Sobraram ${resto}: ${a} − ${b} = ${resto}</p>`, tConta)}`,
    };
  }
  // Conta armada com "empresta 1".
  const da = String(a).split('').reverse().map(Number);
  const db = String(b).split('').reverse().map(Number);
  const linhas = [], digitos = [], marcas = {};
  let empresta = 0, d = 1;
  for (let i = 0; i < da.length; i++, d += 1.8) {
    let x = da[i] - empresta;
    const y = db[i] || 0;
    let txt = `<b>${casa(i)}:</b> `;
    let pegou = false;
    if (empresta && x < 0) {
      txt += `o 0 não tinha o que emprestar, então pegou 1 da casa vizinha, virou 10 e emprestou 1: ficou 9. `;
      x = 9; pegou = true;
      marcas[i + 1] = { v: '−1', d };
    } else if (empresta) txt += `o ${da[i]} emprestou 1 e virou ${x}. `;
    if (pegou) {
      txt += `${x} − ${y} = ${x - y}.`;
      digitos.push({ v: x - y, d });
      empresta = 1;
    } else if (x < y) {
      txt += `${x} − ${y} não dá! Pegamos 1 emprestado da casa vizinha: ${x + 10} − ${y} = ${x + 10 - y}.`;
      marcas[i + 1] = { v: '−1', d };
      digitos.push({ v: x + 10 - y, d });
      empresta = 1;
    } else {
      txt += `${x} − ${y} = ${x - y}.`;
      digitos.push({ v: x - y, d });
      empresta = 0;
    }
    linhas.push(txt);
  }
  digitos.length = String(resto).length; // sem zeros à esquerda
  const fim = 1 + da.length * 1.8;
  return {
    fala: `Vamos armar a conta e tirar casa por casa, começando pelas unidades. ${linhas.map(l => l.replace(/<[^>]+>/g, '')).join(' ')} O resultado é ${resto}.`,
    html: `
      <p>Armamos a conta e tiramos <b>casa por casa</b>, da direita para a esquerda.</p>
      ${contaArmada(a, b, '−', digitos, marcas)}
      ${passos(linhas, 1, 1.8)}
      ${aparece(`<p class="resultado">${a} − ${b} = ${resto}</p>`, fim)}`,
  };
}
