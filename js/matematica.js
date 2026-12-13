// Gerador de exercícios de matemática por nível e etapa.
// Determinístico: a mesma etapa sempre gera o mesmo exercício.

export const TOTAL_ETAPAS = 50;

export const SIMBOLO = { soma: '+', subtracao: '−', multiplicacao: '×', divisao: '÷' };
const PALAVRA = { soma: 'mais', subtracao: 'menos', multiplicacao: 'vezes', divisao: 'dividido por' };

// Gerador pseudoaleatório com semente (mulberry32).
export function rng(texto) {
  let h = 1779033703;
  for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = (h << 13) | (h >>> 19);
  return () => {
    h = (h + 0x6D2B79F5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (r, min, max) => min + Math.floor(r() * (max - min + 1));

function soma(r, [a1, a2], [b1, b2]) { return { op: 'soma', a: int(r, a1, a2), b: int(r, b1, b2) }; }
function sub(r, [a1, a2], [b1, b2]) {
  const a = int(r, a1, a2);
  return { op: 'subtracao', a, b: int(r, Math.min(b1, a - 1), Math.min(b2, a - 1)) };
}
function mult(r, [a1, a2], [b1, b2]) { return { op: 'multiplicacao', a: int(r, a1, a2), b: int(r, b1, b2) }; }
function div(r, [d1, d2], [q1, q2]) {
  const b = int(r, d1, d2), q = int(r, q1, q2);
  return { op: 'divisao', a: b * q, b };
}

// 3º ano: soma e subtração → multiplicação → divisão exata → revisão.
function conta3(e, r) {
  if (e <= 5) return soma(r, [1, 5], [1, 5]);
  if (e <= 10) return soma(r, [5, 15], [2, 9]);
  if (e <= 15) return sub(r, [6, 15], [1, 5]);
  if (e <= 20) return sub(r, [15, 30], [3, 14]);
  if (e <= 25) return soma(r, [15, 60], [10, 39]);
  if (e <= 30) return sub(r, [30, 99], [10, 29]);
  if (e <= 35) return mult(r, [2, 5], [1, 5]);
  if (e <= 40) return mult(r, [2, 5], [2, 10]);
  if (e <= 45) return div(r, [2, 5], [1, 5]);
  return [
    () => soma(r, [100, 400], [10, 99]),
    () => sub(r, [100, 300], [10, 99]),
    () => mult(r, [2, 9], [2, 10]),
    () => div(r, [2, 9], [2, 10]),
  ][(e - 46) % 4]();
}

// 6º ano: tabuada do 2 ao 10 → números maiores.
function conta6(e, r) {
  if (e <= 18) {
    const fator = 2 + Math.floor((e - 1) / 2);
    const outro = int(r, 2, 10);
    return e % 2 ? { op: 'multiplicacao', a: fator, b: outro } : { op: 'multiplicacao', a: outro, b: fator };
  }
  if (e <= 22) return mult(r, [6, 10], [6, 10]);
  if (e <= 26) return div(r, [3, 10], [3, 10]);
  if (e <= 30) return e % 2 ? soma(r, [100, 899], [100, 899]) : sub(r, [400, 999], [100, 399]);
  if (e <= 35) return mult(r, [12, 99], [3, 9]);
  if (e <= 40) return div(r, [3, 9], [12, 60]);
  if (e <= 44) return e % 2 ? soma(r, [1000, 9999], [100, 4999]) : sub(r, [3000, 9999], [1000, 2999]);
  if (e <= 47) return mult(r, [11, 40], [11, 25]);
  return div(r, [11, 20], [5, 25]);
}

function resultado({ op, a, b }) {
  return { soma: a + b, subtracao: a - b, multiplicacao: a * b, divisao: a / b }[op];
}

// Três alternativas erradas, plausíveis e diferentes da certa.
function distratores({ op, a, b }, certa, r) {
  const perto = [certa + 1, certa - 1, certa + 2, certa - 2, certa + 10, certa - 10];
  const tipicos = {
    soma: [a - b, certa - 10, certa + 1],
    subtracao: [a + b, certa + 10, certa - 1],
    multiplicacao: [a * (b + 1), a * (b - 1), a + b, certa + a],
    divisao: [certa + 1, certa - 1, a - b, certa * 2],
  }[op];
  const usados = new Set([certa]);
  const lista = [];
  const pegar = cands => {
    const embaralhados = cands.map(v => [r(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    for (const v of embaralhados) {
      if (lista.length >= 3) return;
      if (v >= 0 && Number.isInteger(v) && !usados.has(v)) { usados.add(v); lista.push(v); }
    }
  };
  pegar(tipicos.slice(0, 2));
  pegar(perto);
  for (let i = 3; lista.length < 3; i++) pegar([certa + i]);
  return lista;
}

export function gerarExercicio(nivel, etapa) {
  const r = rng(`mat:${nivel}:${etapa}`);
  const conta = (nivel === 3 ? conta3 : conta6)(etapa, r);
  const resposta = resultado(conta);
  const alternativas = [resposta, ...distratores(conta, resposta, r)]
    .map(v => [r(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  return {
    ...conta,
    etapa,
    resposta,
    alternativas,
    enunciado: `${conta.a} ${SIMBOLO[conta.op]} ${conta.b} = ?`,
    fala: `Quanto é ${conta.a} ${PALAVRA[conta.op]} ${conta.b}?`,
  };
}
