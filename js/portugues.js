// Etapas de Português: textos em dados/portugues-Nano.json.
// Cada pergunta é uma etapa; um texto serve a várias etapas seguidas.
// No JSON a primeira alternativa é a certa; aqui a ordem é embaralhada (sempre igual por etapa).
import { VERSAO } from './app.js?v=0.1.0-alpha.5';
import { rng } from './matematica.js?v=0.1.0-alpha.5';

const cache = {};

async function carregar(nivel) {
  if (!cache[nivel]) {
    cache[nivel] = fetch(`dados/portugues-${nivel}ano.json?v=${VERSAO}`)
      .then(r => { if (!r.ok) throw new Error('Falha ao carregar textos'); return r.json(); })
      .catch(e => { delete cache[nivel]; throw e; });
  }
  return cache[nivel];
}

export async function obterEtapa(nivel, etapa) {
  const dados = await carregar(nivel);
  let n = 0;
  for (const [i, texto] of dados.textos.entries()) {
    for (const [j, p] of texto.perguntas.entries()) {
      if (++n !== etapa) continue;
      const r = rng(`port-${nivel}-${etapa}`);
      const alternativas = [...p.alternativas];
      for (let k = alternativas.length - 1; k > 0; k--) {
        const x = Math.floor(r() * (k + 1));
        [alternativas[k], alternativas[x]] = [alternativas[x], alternativas[k]];
      }
      return {
        texto, numTexto: i + 1, numPergunta: j + 1, totalPerguntas: texto.perguntas.length,
        pergunta: p.pergunta, alternativas, resposta: p.alternativas[0],
      };
    }
  }
  return null;
}
