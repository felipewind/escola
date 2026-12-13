// Explicação animada da multiplicação.
import { nomes, item, aparece, passos, relogio } from './comum.js?v=0.1.0-alpha.3';

export function explicar({ a, b, tema }) {
  const n = nomes(tema);
  const total = a * b;
  if (a <= 10 && b <= 10) {
    // a grupos de b itens, uma fileira por vez, contando de b em b.
    const t = relogio();
    const fileiras = Array.from({ length: a }, (_, i) => {
      const itens = Array.from({ length: b }, () => item(tema, t(0.1))).join('');
      const conta = aparece(`<b>${(i + 1) * b}</b>`, t(0.35), 'span', 'conta-fileira');
      return `<div class="fileira">${itens}${conta}</div>`;
    }).join('');
    const fim = t(0);
    const contagem = Array.from({ length: a }, (_, i) => (i + 1) * b).join(', ');
    return {
      fala: `${a} vezes ${b} é o mesmo que ${a} grupos de ${b}. Contando de ${b} em ${b}: ${contagem}. Então ${a} vezes ${b} é igual a ${total}.`,
      html: `
        <p><b>${a} × ${b}</b> é o mesmo que <b>${a} grupos de ${b}</b> ${n.itens}.</p>
        <div class="fileiras ${total > 40 ? 'pequeno' : ''}">${fileiras}</div>
        ${aparece(`<p>Contando de ${b} em ${b}: ${contagem}.</p>`, fim)}
        ${aparece(`<p class="resultado">${a} × ${b} = ${total}</p>`, fim + 0.8)}`,
    };
  }
  // Números maiores: separar em dezenas e unidades.
  const [g, p] = a >= b ? [a, b] : [b, a];
  let linhas;
  if (p < 10) {
    const dez = g - (g % 10), uni = g % 10;
    linhas = [
      `Separamos o ${g} em <b>${dez} + ${uni}</b>.`,
      `${dez} × ${p} = <b>${dez * p}</b>`,
      `${uni} × ${p} = <b>${uni * p}</b>`,
      `Somamos as partes: ${dez * p} + ${uni * p} = <b>${total}</b>`,
    ];
  } else {
    const dez = p - (p % 10), uni = p % 10;
    linhas = [
      `Separamos o ${p} em <b>${dez} + ${uni}</b>.`,
      `${g} × ${dez} = <b>${g * dez}</b> (${g} × ${dez / 10} = ${g * dez / 10} e colocamos um zero no fim)`,
      `${g} × ${uni} = <b>${g * uni}</b>`,
      `Somamos as partes: ${g * dez} + ${g * uni} = <b>${total}</b>`,
    ];
  }
  return {
    fala: `Para multiplicar números grandes, separamos em partes mais fáceis. ${linhas.map(l => l.replace(/<[^>]+>/g, '').replace(/\.$/, '')).join('. ')}.`,
    html: `
      <p>Números grandes? Separamos em <b>partes mais fáceis</b> e depois juntamos.</p>
      ${passos(linhas, 0.5, 1.8)}
      ${aparece(`<p class="resultado">${a} × ${b} = ${total}</p>`, 0.5 + linhas.length * 1.8)}`,
  };
}
