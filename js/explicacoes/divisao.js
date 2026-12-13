// Explicação animada da divisão exata.
import { nomes, item, aparece, passos, relogio } from './comum.js?v=0.1.0-alpha.5';

export function explicar({ a, b, tema }) {
  const n = nomes(tema);
  const q = a / b;
  if (a <= 40 && b <= 10) {
    // Distribui os itens um por um entre b grupos.
    const t = relogio(0.8);
    const grupos = Array.from({ length: b }, () => []);
    for (let k = 0; k < a; k++) grupos[k % b].push(item(tema, t(0.2)));
    const fim = t(0.3);
    return {
      fala: `Vamos dividir ${a} ${n.itens} entre ${b} ${n.grupos}, uma de cada vez, para ficar igual para todos. Cada um ficou com ${q}. Então ${a} dividido por ${b} é igual a ${q}.`,
      html: `
        <p>Vamos dividir <b>${a}</b> ${n.itens} entre <b>${b}</b> ${n.grupos}, uma de cada vez, para ficar igual para todos.</p>
        <div class="potes">${grupos.map((g, i) => `<div class="pote"><span class="pote-nome">${i + 1}</span>${g.join('')}</div>`).join('')}</div>
        ${aparece(`<p class="resultado">Cada um ficou com ${q}: ${a} ÷ ${b} = ${q}</p>`, fim)}`,
    };
  }
  if (b <= 10 && q <= 10) {
    // Usa a tabuada: contar de b em b até chegar em a.
    const pulos = Array.from({ length: q }, (_, i) => (i + 1) * b);
    const linhas = [
      `Dividir é o contrário de multiplicar. Pergunta: <b>qual número vezes ${b} dá ${a}</b>?`,
      `Contando de ${b} em ${b}: ${pulos.join(', ')}.`,
      `Contamos <b>${q}</b> vezes. Então ${q} × ${b} = ${a}.`,
    ];
    return {
      fala: `${linhas.map(l => l.replace(/<[^>]+>/g, '')).join(' ')} Então ${a} dividido por ${b} é igual a ${q}.`,
      html: `
        ${passos(linhas, 0.3, 2)}
        ${aparece(`<p class="resultado">${a} ÷ ${b} = ${q}</p>`, 0.3 + linhas.length * 2)}`,
    };
  }
  // Números maiores: tirar pedaços fáceis (×10, ×20...) até acabar.
  const linhas = [`Pensamos: <b>quantas vezes o ${b} cabe no ${a}</b>? Vamos tirar pedaços fáceis.`];
  let resto = a;
  const partes = [];
  while (resto > 0) {
    let m = 1;
    while (b * m * 10 <= resto) m *= 10;
    const vezes = Math.floor(resto / (b * m)) * m;
    linhas.push(`${b} × ${vezes} = ${b * vezes}. Sobram ${resto} − ${b * vezes} = <b>${resto - b * vezes}</b>.`);
    partes.push(vezes);
    resto -= b * vezes;
  }
  if (partes.length > 1) linhas.push(`Juntamos as vezes: ${partes.join(' + ')} = <b>${q}</b>.`);
  linhas.push(`Conferindo: ${q} × ${b} = ${a}. Certinho!`);
  return {
    fala: `${linhas.map(l => l.replace(/<[^>]+>/g, '')).join(' ')} Então ${a} dividido por ${b} é igual a ${q}.`,
    html: `
      ${passos(linhas, 0.3, 1.8)}
      ${aparece(`<p class="resultado">${a} ÷ ${b} = ${q}</p>`, 0.3 + linhas.length * 1.8)}`,
  };
}
