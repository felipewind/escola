// Rotas (#hash) e telas.
import * as progresso from './progresso.js?v=0.1.0-rc.2';
import * as audio from './audio.js?v=0.1.0-rc.2';
import { gerarExercicio, TOTAL_ETAPAS } from './matematica.js?v=0.1.0-rc.2';
import { mapa } from './jornada.js?v=0.1.0-rc.2';
import { obterEtapa } from './portugues.js?v=0.1.0-rc.2';
import * as rec from './recompensas.js?v=0.1.0-rc.2';
import * as soma from './explicacoes/soma.js?v=0.1.0-rc.2';
import * as subtracao from './explicacoes/subtracao.js?v=0.1.0-rc.2';
import * as multiplicacao from './explicacoes/multiplicacao.js?v=0.1.0-rc.2';
import * as divisao from './explicacoes/divisao.js?v=0.1.0-rc.2';

export const VERSAO = '0.1.0-rc.2';

const EXPLICACOES = { soma, subtracao, multiplicacao, divisao };

const app = document.getElementById('app');
const cssTema = document.getElementById('css-tema');

export const ATIVIDADES = [
  { id: '3ano-ferias', nome: '3º ano – Férias', emoji: '🌞', sub: 'Para quem vai para o 3º ano' },
  { id: '6ano-ferias', nome: '6º ano – Férias', emoji: '🚀', sub: 'Para quem vai para o 6º ano' },
];

export const MATERIAS = [
  { id: 'matematica', nome: 'Matemática', emoji: '🔢' },
  { id: 'portugues', nome: 'Português', emoji: '📖' },
];

const TEMAS = {
  capivara: {
    nome: 'Capivara', img: 'img/capivara.svg',
    ola: p => `Oi, ${p.nome}! Que bom te ver. Vamos aprender juntos?`,
    materia: 'Escolha a matéria e bora passear pela trilha!',
    mapa: 'Trilha do Lago',
    acertos: ['Muito bem!', 'Arrasou!', 'Isso mesmo!', 'Que capivara esperta!', 'Mandou bem!'],
    erro: 'Quase! Respira fundo e tenta de novo.',
  },
  guerreiro: {
    nome: 'Guerreiro', img: 'img/guerreiro.svg',
    ola: p => `${p.nomeGuerreiro || p.nome}, seu treino começa agora! Cada acerto aumenta seu poder!`,
    materia: 'Escolha sua arena de treino!',
    mapa: 'Caminho do Treino',
    acertos: ['Golpe certeiro!', 'Seu poder aumentou!', 'Acertou em cheio!', 'Treino perfeito!', 'Energia no máximo!'],
    erro: 'Foi por pouco! Concentre a energia e tente de novo.',
  },
};

// ---------- Utilidades ----------

function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function aplicarTema(tema) {
  if (!TEMAS[tema]) tema = 'neutro';
  if (document.body.dataset.tema !== tema) {
    document.body.dataset.tema = tema;
    cssTema.href = `css/temas/${tema}.css?v=${VERSAO}`;
  }
}

// Adiciona ▶️ em tudo que tiver data-ouvir.
function ativarOuvir(raiz) {
  raiz.querySelectorAll('[data-ouvir]').forEach(el => {
    el.append(audio.botaoOuvir(el.dataset.ouvir || el.textContent));
  });
}

function render(html) {
  audio.parar();
  app.innerHTML = html;
  ativarOuvir(app);
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function ir(rota) {
  location.hash = rota;
}

// ---------- Telas ----------

function telaPerfis() {
  const perfis = progresso.listarPerfis();
  if (!perfis.length) return ir('#/novo');
  aplicarTema('neutro');
  render(`
    <h1 data-ouvir="Quem vai estudar hoje?">Quem vai estudar hoje?</h1>
    <div class="grade">
      ${perfis.map(p => `
        <a class="cartao" href="#/p/${p.id}">
          <img src="${rec.mascoteSrc(p)}" alt="">
          <span class="titulo">${esc(p.nome)}</span>
          <span class="sub">${TEMAS[p.tema].nome}</span>
        </a>`).join('')}
      <a class="cartao novo" href="#/novo">
        <span class="mais">+</span><span class="titulo">Novo perfil</span>
      </a>
    </div>
    <p class="versao">versão ${VERSAO}</p>`);
}

function telaNovoPerfil() {
  const temPerfis = progresso.listarPerfis().length > 0;
  aplicarTema('neutro');
  render(`
    ${temPerfis ? '<a class="voltar" href="#/">← Voltar</a>' : ''}
    <h1 data-ouvir="Vamos criar seu perfil!">Vamos criar seu perfil!</h1>
    <form class="form" id="f-perfil" autocomplete="off">
      <label>Seu nome
        <input type="text" name="nome" maxlength="30" required placeholder="Digite seu nome">
      </label>
      <fieldset style="border:0;padding:0;margin:0">
        <legend style="font-weight:700;margin-bottom:.4rem">Escolha seu tema</legend>
        <div class="escolha-tema">
          ${Object.entries(TEMAS).map(([id, t], i) => `
            <label>
              <input type="radio" name="tema" value="${id}" ${i === 0 ? 'checked' : ''}>
              <span class="opcao"><img src="${t.img}" alt="">${t.nome}</span>
            </label>`).join('')}
        </div>
      </fieldset>
      <label id="campo-guerreiro" class="oculto">Nome do guerreiro
        <input type="text" name="nomeGuerreiro" maxlength="30" placeholder="Ex.: Trovão Veloz">
      </label>
      <button class="btn" type="submit">Começar!</button>
    </form>
    <p class="versao">versão ${VERSAO}</p>`);
  const f = document.getElementById('f-perfil');
  const campoG = document.getElementById('campo-guerreiro');
  f.addEventListener('change', () => {
    campoG.classList.toggle('oculto', f.tema.value !== 'guerreiro');
  });
  f.addEventListener('submit', e => {
    e.preventDefault();
    try {
      const p = progresso.criarPerfil({ nome: f.nome.value, tema: f.tema.value, nomeGuerreiro: f.nomeGuerreiro.value });
      ir(`#/p/${p.id}`);
    } catch (err) {
      f.nome.focus();
    }
  });
  f.nome.focus();
}

function saudacao(perfil, texto) {
  const t = TEMAS[perfil.tema];
  return `
    <div class="saudacao">
      <img class="mascote-anima" src="${rec.mascoteSrc(perfil)}" alt="${t.nome}">
      <div class="balao" data-ouvir="${esc(texto)}">${esc(texto)}</div>
    </div>`;
}

function comPerfil(id) {
  const p = progresso.obterPerfil(id);
  if (!p) { ir('#/'); return null; }
  progresso.selecionarPerfil(id);
  aplicarTema(p.tema);
  return p;
}

function telaMenu(id) {
  const p = comPerfil(id);
  if (!p) return;
  const r = progresso.resumo(id);
  render(`
    ${saudacao(p, TEMAS[p.tema].ola(p))}
    <h1 data-ouvir="Escolha a atividade">Escolha a atividade</h1>
    <div class="grade">
      ${ATIVIDADES.map(a => `
        <a class="cartao" href="#/p/${p.id}/${a.id}">
          <span class="emoji">${a.emoji}</span>
          <span class="titulo">${a.nome}</span>
          <span class="sub">${a.sub}</span>
        </a>`).join('')}
    </div>
    <p class="dica" style="margin-top:1rem">⭐ ${r.pontos} pontos · ✅ ${r.etapas} etapas concluídas${p.tema === 'guerreiro' ? ` · ⚡ poder ${(r.pontos * 10).toLocaleString('pt-BR')}` : ''}</p>
    <div class="acoes">
      <a class="btn" href="#/p/${p.id}/conquistas">🏆 Minhas conquistas</a>
      <a class="btn sec" href="#/">Trocar perfil</a>
      <button class="btn sec" id="apagar">Apagar perfil</button>
    </div>`);
  document.getElementById('apagar').addEventListener('click', () => {
    if (confirm(`Apagar o perfil de ${p.nome}? Todo o progresso será perdido.`)) {
      progresso.removerPerfil(p.id);
      ir('#/');
    }
  });
}

function telaMaterias(id, atividadeId) {
  const p = comPerfil(id);
  if (!p) return;
  const a = ATIVIDADES.find(x => x.id === atividadeId);
  if (!a) return ir(`#/p/${id}`);
  render(`
    <a class="voltar" href="#/p/${p.id}">← Atividades</a>
    <h1 data-ouvir="${a.nome}. ${TEMAS[p.tema].materia}">${a.nome}</h1>
    <p class="dica">${TEMAS[p.tema].materia}</p>
    <div class="grade">
      ${MATERIAS.map(m => {
        const prog = progresso.obterProgresso(p.id, a.id, m.id);
        return `
        <a class="cartao" href="#/p/${p.id}/${a.id}/${m.id}">
          <span class="emoji">${m.emoji}</span>
          <span class="titulo">${m.nome}</span>
          <span class="sub">${prog.concluidas.length} de 50 etapas</span>
        </a>`;
      }).join('')}
    </div>`);
}

function contexto(id, atividadeId, materiaId) {
  const p = comPerfil(id);
  if (!p) return null;
  const a = ATIVIDADES.find(x => x.id === atividadeId);
  const m = MATERIAS.find(x => x.id === materiaId);
  if (!a || !m) { ir(`#/p/${id}`); return null; }
  return { p, a, m, t: TEMAS[p.tema], base: `#/p/${p.id}/${a.id}/${m.id}`, nivel: a.id.startsWith('3') ? 3 : 6 };
}

function telaJornada(id, atividadeId, materiaId) {
  const c = contexto(id, atividadeId, materiaId);
  if (!c) return;
  const { p, a, m, t, base } = c;
  const prog = progresso.obterProgresso(p.id, a.id, m.id);
  const feitas = prog.concluidas.length;
  const completa = prog.etapaAtual > TOTAL_ETAPAS;
  render(`
    <a class="voltar" href="#/p/${p.id}/${a.id}">← Matérias</a>
    <h1>${m.emoji} ${m.nome}</h1>
    <p class="dica">${t.mapa} · ${a.nome}</p>
    <div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="${TOTAL_ETAPAS}" aria-valuenow="${feitas}">
      <span style="width:${(feitas / TOTAL_ETAPAS) * 100}%"></span>
    </div>
    <p class="dica">${feitas} de ${TOTAL_ETAPAS} etapas · ⭐ ${prog.pontos} pontos</p>
    ${completa
      ? `<p class="aviso" data-ouvir="Parabéns! Você completou a jornada inteira!">🏆 Parabéns! Você completou a jornada inteira!</p>`
      : `<p class="centro"><a class="btn" href="${base}/${prog.etapaAtual}">${prog.etapaAtual === 1 ? 'Começar' : 'Continuar'}: etapa ${prog.etapaAtual} ▶</a></p>`}
    ${mapa({ total: TOTAL_ETAPAS, etapaAtual: prog.etapaAtual, concluidas: prog.concluidas, tema: p.tema, mascote: rec.mascoteSrc(p), href: e => `${base}/${e}` })}`);
  const atual = document.getElementById('no-atual');
  if (atual && prog.etapaAtual > 5) atual.scrollIntoView({ block: 'center' });
}

function telaExercicio(id, atividadeId, materiaId, etapa) {
  const c = contexto(id, atividadeId, materiaId);
  if (!c) return;
  const { p, a, m, t, base, nivel } = c;
  const prog = progresso.obterProgresso(p.id, a.id, m.id);
  if (!(etapa >= 1 && etapa <= TOTAL_ETAPAS) || etapa > prog.etapaAtual) return ir(base);
  if (m.id === 'portugues') return telaPortugues(c, etapa, prog);
  const ex = gerarExercicio(nivel, etapa);
  const alts = ex.alternativas;
  const falaAlt = `As alternativas são: ${alts.slice(0, -1).join(', ')} ou ${alts.at(-1)}.`;
  render(`
    <a class="voltar" href="${base}">← Mapa</a>
    <p class="etapa-rotulo">Etapa ${etapa} de ${TOTAL_ETAPAS}${etapa % 10 === 0 ? ' · etapa especial!' : ''}</p>
    <div class="exercicio">
      <img class="mascote-anima ex-mascote" src="${rec.mascoteSrc(c.p)}" alt="">
      <p class="enunciado" data-ouvir="${esc(`${ex.fala} ${falaAlt}`)}">${ex.enunciado.replace('?', '<span class="lacuna">?</span>')}</p>
    </div>
    <div class="alternativas">${alts.map(v => `<button type="button" class="alt" data-v="${v}">${v}</button>`).join('')}</div>
    <p class="feedback" id="feedback" aria-live="polite"></p>
    <div class="acoes" id="acoes"><button type="button" class="btn sec" id="btn-explica">💡 Como funciona?</button></div>
    <div class="explica oculto" id="explica" role="dialog" aria-modal="true" aria-label="Como funciona"></div>`);

  const lacuna = app.querySelector('.lacuna');
  let viuExplicacao = false;
  responder(c, etapa, prog, {
    certa: String(ex.resposta),
    ajudou: () => viuExplicacao,
    aoAcertar: () => { lacuna.textContent = ex.resposta; lacuna.classList.add('certa'); },
    dicaErro: `A resposta certa é ${ex.resposta}. Veja em "Como funciona?" e depois toque nela para continuar.`,
  });

  // Explicação animada.
  const painel = document.getElementById('explica');
  function abrirExplicacao() {
    viuExplicacao = true;
    audio.parar();
    const { html, fala } = EXPLICACOES[ex.op].explicar({ ...ex, tema: p.tema });
    painel.innerHTML = `
      <div class="explica-caixa">
        <h2 data-ouvir="${esc(fala)}">💡 Como funciona?</h2>
        <div class="explica-corpo">${html}</div>
        <div class="acoes">
          <button type="button" class="btn sec" data-acao="repetir">🔁 Ver de novo</button>
          <button type="button" class="btn" data-acao="fechar">Entendi!</button>
        </div>
      </div>`;
    ativarOuvir(painel);
    painel.classList.remove('oculto');
    painel.querySelector('[data-acao=fechar]').focus({ preventScroll: true });
  }
  function fecharExplicacao() {
    audio.parar();
    painel.classList.add('oculto');
    painel.innerHTML = '';
  }
  document.getElementById('btn-explica').addEventListener('click', abrirExplicacao);
  painel.addEventListener('click', e => {
    const acao = e.target.closest('[data-acao]')?.dataset.acao;
    if (acao === 'repetir') abrirExplicacao();
    if (acao === 'fechar' || e.target === painel) fecharExplicacao();
  });
  painel.addEventListener('keydown', e => { if (e.key === 'Escape') fecharExplicacao(); });
}

let sequencia = 0; // acertos seguidos de primeira (para golpes especiais)

// Liga as alternativas (.alt com data-v) de um exercício: acerto, erro, pontos e avanço.
function responder(c, etapa, prog, { certa, ajudou = () => false, aoAcertar = () => {}, dicaErro }) {
  const { p, a, m, t, base } = c;
  const jaFeita = prog.concluidas.includes(etapa);
  const fb = document.getElementById('feedback');
  const acoes = document.getElementById('acoes');
  const botoes = [...app.querySelectorAll('.alt')];
  let erros = 0, terminou = false;
  const dizer = texto => { if (audio.ativo()) audio.falar(texto); };

  botoes.forEach(btn => btn.addEventListener('click', () => {
    if (terminou || btn.disabled) return;
    if (btn.dataset.v === certa) {
      terminou = true;
      btn.classList.add('certa');
      botoes.forEach(b => { if (b !== btn) b.disabled = true; });
      aoAcertar();
      app.querySelector('.ex-mascote')?.classList.add('comemora');
      const pontos = jaFeita ? 0 : erros >= 2 ? 2 : erros === 1 || ajudou() ? 5 : 10;
      progresso.registrarResposta(p.id, a.id, m.id, { etapa, acertou: true, pontos });
      const marco = etapa % 10 === 0 && !jaFeita;
      let novidade = '';
      if (marco) {
        const antes = rec.estado(p).marcos;
        progresso.adicionarRecompensa(p.id, `${a.id}/${m.id}/marco-${etapa}`);
        novidade = rec.novidadeMarco(p, antes);
        const img = app.querySelector('.ex-mascote');
        if (img) img.src = rec.mascoteSrc(p, antes + 1);
      }
      sequencia = erros === 0 ? sequencia + 1 : 0;
      const golpe = (p.tema === 'guerreiro' ? rec.GOLPES : rec.SEQUENCIA_CAPIVARA)[sequencia];
      const frase = erros >= 2 ? 'Isso! Agora você sabe.' : t.acertos[etapa % t.acertos.length];
      const ganho = !pontos ? '' : p.tema === 'guerreiro'
        ? ` <b>+${pontos} pontos · ⚡ +${pontos * 10} de poder</b>`
        : ` <b>+${pontos} pontos</b>`;
      fb.className = 'feedback acerto';
      fb.innerHTML = `${frase}${ganho}${golpe ? `<br><span class="golpe">${golpe}</span>` : ''}${novidade ? `<br>${novidade}` : ''}`;
      dizer(`${frase} ${golpe || ''} ${novidade.replace(/<[^>]+>/g, ' ').replace(/[^\p{L}\p{N}\s!.,]/gu, '')}`);
      acoes.innerHTML = etapa < TOTAL_ETAPAS
        ? `<a class="btn" href="${base}/${etapa + 1}">Próxima etapa ▶</a><a class="btn sec" href="${base}">Ver mapa</a>`
        : `<a class="btn" href="${base}">🏆 Ver a jornada completa</a>`;
      acoes.querySelector('a').focus({ preventScroll: true });
      acoes.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } else {
      erros++;
      sequencia = 0;
      btn.disabled = true;
      btn.classList.add('errada');
      progresso.registrarResposta(p.id, a.id, m.id, { etapa, acertou: false });
      fb.className = 'feedback erro';
      if (erros >= 2) {
        botoes.find(b => b.dataset.v === certa).classList.add('mostra-certa');
        fb.textContent = dicaErro;
      } else {
        fb.textContent = t.erro;
      }
      dizer(fb.textContent);
    }
  }));
}

function htmlTexto(texto) {
  if (texto.formato === 'versos') {
    const estrofes = texto.texto.join('\n').split('\n\n');
    return estrofes.map(e => `<p class="versos">${e.split('\n').map(esc).join('<br>')}</p>`).join('');
  }
  return texto.texto.map(par => `<p>${esc(par)}</p>`).join('');
}

async function telaPortugues(c, etapa, prog) {
  const { t, base, nivel } = c;
  const hash = location.hash;
  let e;
  try {
    e = await obterEtapa(nivel, etapa);
  } catch {
    e = null;
  }
  if (location.hash !== hash) return;
  if (!e) {
    return render(`
      <a class="voltar" href="${base}">← Mapa</a>
      <p class="aviso">Não consegui carregar o texto. Verifique a internet e tente de novo.</p>
      <p class="centro"><a class="btn" href="javascript:location.reload()">Tentar de novo</a></p>`);
  }
  const alts = e.alternativas;
  const falaTexto = `${e.texto.titulo}. ${e.texto.texto.filter(Boolean).join(' ')}`;
  const falaPergunta = `${e.pergunta} ${alts.map((v, i) => `Alternativa ${i + 1}: ${v}.`).join(' ')}`;
  render(`
    <a class="voltar" href="${base}">← Mapa</a>
    <p class="etapa-rotulo">Etapa ${etapa} de ${TOTAL_ETAPAS}${etapa % 10 === 0 ? ' · etapa especial!' : ''}</p>
    <p class="dica">Texto ${e.numTexto} · pergunta ${e.numPergunta} de ${e.totalPerguntas}</p>
    <article class="leitura">
      <h2 data-ouvir="${esc(falaTexto)}">📖 ${esc(e.texto.titulo)}</h2>
      ${htmlTexto(e.texto)}
    </article>
    <div class="pergunta">
      <img class="mascote-anima ex-mascote" src="${rec.mascoteSrc(c.p)}" alt="">
      <p data-ouvir="${esc(falaPergunta)}">${esc(e.pergunta)}</p>
    </div>
    <div class="alternativas texto">${alts.map((v, i) => `<button type="button" class="alt" data-v="${esc(v)}"><span class="letra">${'ABCD'[i]}</span>${esc(v)}</button>`).join('')}</div>
    <p class="feedback" id="feedback" aria-live="polite"></p>
    <div class="acoes" id="acoes"></div>`);
  responder(c, etapa, prog, {
    certa: e.resposta,
    dicaErro: 'A resposta certa está brilhando. Leia o texto de novo e depois toque nela para continuar.',
  });
}

function telaConquistas(id) {
  const p = comPerfil(id);
  if (!p) return;
  const t = TEMAS[p.tema];
  const r = progresso.resumo(p.id);
  const est = rec.estado(p);
  const guerreiro = p.tema === 'guerreiro';
  const fmt = n => n.toLocaleString('pt-BR');
  const taxa = r.acertos + r.erros ? Math.round((r.acertos / (r.acertos + r.erros)) * 100) : 0;

  let destaque, colecao;
  if (guerreiro) {
    const atual = rec.transformacao(est.marcos);
    const prox = rec.TRANSFORMACOES.find(x => x.marcos > est.marcos);
    destaque = `
      <p class="titulo-conquista">${esc(p.nomeGuerreiro || p.nome)}</p>
      <p>Forma: <b>${atual.nome}</b></p>
      <p class="poder">⚡ Nível de poder: <b>${fmt(est.poder)}</b></p>
      <p class="dica">${prox ? `Próxima transformação (${prox.nome}) com ${prox.marcos} cristais.` : 'Você alcançou a forma máxima!'}</p>`;
    colecao = `
      <h2>💎 Cristais de poder (${est.marcos} de 20)</h2>
      ${rec.JORNADAS.map(j => `
        <div class="linha-cristais"><span>${j.nome}</span><div>${[10, 20, 30, 40, 50].map(e =>
          rec.svgCristal(j.cor, j.claro, !est.marcosLista.includes(`${j.id}/marco-${e}`))).join('')}</div></div>`).join('')}
      <h2>🔥 Transformações</h2>
      <div class="grade-premios">${rec.TRANSFORMACOES.map(x => `
        <div class="premio ${est.marcos >= x.marcos ? '' : 'bloqueado'}">
          <img src="${rec.mascoteSrc(p, x.marcos)}" alt="">
          <span>${x.nome}</span><small>${est.marcos >= x.marcos ? 'Conquistada' : `🔒 ${x.marcos} cristais`}</small>
        </div>`).join('')}</div>`;
  } else {
    destaque = `
      <p class="titulo-conquista">${esc(p.nome)}</p>
      <p>🎁 Baús abertos: <b>${est.marcos}</b> de 20</p>
      <p class="dica">Cada baú aparece a cada 10 etapas de uma jornada.</p>`;
    colecao = `
      <h2>🎒 Acessórios da capivara</h2>
      <div class="grade-premios">${rec.ACESSORIOS.map(x => `
        <div class="premio ${est.marcos >= x.marcos ? '' : 'bloqueado'}">
          <span class="emoji">${x.emoji}</span>
          <span>${x.nome}</span><small>${est.marcos >= x.marcos ? 'Conquistado' : `🔒 ${x.marcos} baús`}</small>
        </div>`).join('')}</div>`;
  }

  const jornadas = rec.JORNADAS.map(j => {
    const [ativ, mat] = j.id.split('/');
    return { ...j, ativ, mat, prog: progresso.obterProgresso(p.id, ativ, mat) };
  });
  const historico = jornadas
    .flatMap(j => j.prog.historico.map(h => ({ ...h, nome: j.nome })))
    .sort((x, y) => y.data.localeCompare(x.data))
    .slice(0, 10);
  const dataCurta = iso => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

  render(`
    <a class="voltar" href="#/p/${p.id}">← Atividades</a>
    <h1 data-ouvir="Minhas conquistas">🏆 Minhas conquistas</h1>
    <section class="painel conquista">
      <img class="mascote-anima" src="${rec.mascoteSrc(p)}" alt="${t.nome}">
      <div>${destaque}</div>
    </section>
    <section class="numeros">
      <div><b>${fmt(r.pontos)}</b><span>pontos</span></div>
      <div><b>${r.etapas}</b><span>etapas</span></div>
      <div><b>${r.acertos}</b><span>acertos</span></div>
      <div><b>${taxa}%</b><span>de acerto</span></div>
    </section>
    <section class="painel">${colecao}</section>
    <section class="painel">
      <h2>🗺️ Jornadas</h2>
      ${jornadas.map(j => `
        <a class="linha-jornada" href="#/p/${p.id}/${j.ativ}/${j.mat}">
          <span>${j.nome}</span>
          <span class="barra"><span style="width:${(j.prog.concluidas.length / TOTAL_ETAPAS) * 100}%"></span></span>
          <small>${j.prog.concluidas.length}/${TOTAL_ETAPAS} · ⭐ ${j.prog.pontos}</small>
        </a>`).join('')}
    </section>
    <section class="painel">
      <h2>📜 Últimas respostas</h2>
      ${historico.length ? `<ul class="historico">${historico.map(h => `
        <li><span>${h.acertou ? '✅' : '❌'}</span><span>${h.nome} · etapa ${h.etapa}</span><small>${dataCurta(h.data)}</small></li>`).join('')}</ul>`
        : '<p class="dica">Ainda não há respostas. Bora começar uma jornada!</p>'}
    </section>
    <form class="form" id="f-editar" autocomplete="off">
      <h2 style="margin:0">✏️ Editar perfil</h2>
      <label>Nome <input type="text" name="nome" maxlength="30" required value="${esc(p.nome)}"></label>
      ${guerreiro ? `<label>Nome do guerreiro <input type="text" name="nomeGuerreiro" maxlength="30" placeholder="Ex.: Trovão Veloz" value="${esc(p.nomeGuerreiro || '')}"></label>` : ''}
      <button class="btn" type="submit">Salvar</button>
      <p class="feedback acerto" id="salvo" aria-live="polite"></p>
    </form>`);
  const f = document.getElementById('f-editar');
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.nome.value.trim()) return f.nome.focus();
    progresso.atualizarPerfil(p.id, { nome: f.nome.value, ...(guerreiro ? { nomeGuerreiro: f.nomeGuerreiro.value } : {}) });
    telaConquistas(p.id);
    document.getElementById('salvo').textContent = 'Perfil salvo!';
  });
}

async function telaAudio() {
  const atual = progresso.perfilAtual();
  aplicarTema(atual ? atual.tema : 'neutro');
  const c = audio.config();
  render(`
    <a class="voltar" href="javascript:history.back()">← Voltar</a>
    <h1>Configurar áudio</h1>
    ${audio.suportado ? `
    <form class="form" id="f-audio">
      <label style="flex-direction:row;align-items:center;gap:.6rem">
        <input type="checkbox" name="ativo" ${c.ativo ? 'checked' : ''} style="width:24px;height:24px">
        Modo áudio ligado (mostra ▶️ para ouvir)
      </label>
      <label>Voz
        <select name="voz"><option value="">Carregando vozes…</option></select>
      </label>
      <label>Velocidade: <span id="vel-valor">${c.velocidade}</span>x
        <input type="range" name="velocidade" min="0.5" max="1.5" step="0.1" value="${c.velocidade}">
      </label>
      <button class="btn" type="button" id="testar">▶️ Testar voz</button>
    </form>` : `<p class="aviso">Este navegador não tem leitura em voz alta.</p>`}`);
  if (!audio.suportado) return;
  const f = document.getElementById('f-audio');
  const lista = await audio.vozes();
  f.voz.innerHTML = lista.length
    ? lista.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === c.voz ? 'selected' : ''}>${esc(v.name)} (${v.lang})</option>`).join('')
    : '<option value="">Voz padrão do navegador</option>';
  f.addEventListener('input', () => {
    document.getElementById('vel-valor').textContent = f.velocidade.value;
    audio.salvar({ ativo: f.ativo.checked, voz: f.voz.value, velocidade: Number(f.velocidade.value) });
    atualizarBotaoAudio();
  });
  document.getElementById('testar').addEventListener('click', () =>
    audio.falar('Olá! Esta é a voz que vai ler os exercícios para você.'));
}

// ---------- Botão de áudio no topo ----------

const btnAudio = document.getElementById('btn-audio');
function atualizarBotaoAudio() {
  const on = audio.ativo();
  btnAudio.textContent = on ? '🔊' : '🔇';
  btnAudio.setAttribute('aria-pressed', on);
  btnAudio.title = on ? 'Desligar modo áudio' : 'Ligar modo áudio';
  audio.aplicarClasse();
}
btnAudio.addEventListener('click', () => {
  if (!audio.suportado) return alert('Este navegador não tem leitura em voz alta.');
  audio.alternar();
  atualizarBotaoAudio();
  if (audio.ativo()) audio.falar('Modo áudio ligado.');
});

// ---------- Roteador ----------

function rotear() {
  const partes = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const [rota, ...args] = partes;
  if (!rota) return telaPerfis();
  if (rota === 'novo') return telaNovoPerfil();
  if (rota === 'audio') return telaAudio();
  if (rota === 'p' && args.length === 1) return telaMenu(args[0]);
  if (rota === 'p' && args[1] === 'conquistas') return telaConquistas(args[0]);
  if (rota === 'p' && args.length === 2) return telaMaterias(args[0], args[1]);
  if (rota === 'p' && args.length === 3) return telaJornada(args[0], args[1], args[2]);
  if (rota === 'p' && args.length === 4) return telaExercicio(args[0], args[1], args[2], Number(args[3]));
  ir('#/');
}

window.addEventListener('hashchange', rotear);
atualizarBotaoAudio();
rotear();

// ---------- App instalável (PWA) ----------

if ('serviceWorker' in navigator) {
  // Quando uma versão nova assume o controle, recarrega uma vez para usar só arquivos da versão nova.
  const tinhaControle = !!navigator.serviceWorker.controller;
  let recarregou = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!tinhaControle || recarregou) return;
    recarregou = true;
    location.reload();
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`sw.js?v=${VERSAO}`, { updateViaCache: 'none' }).catch(() => {});
  });
}
