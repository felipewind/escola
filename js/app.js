// Rotas (#hash) e telas.
import * as progresso from './progresso.js';
import * as audio from './audio.js';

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
  },
  guerreiro: {
    nome: 'Guerreiro', img: 'img/guerreiro.svg',
    ola: p => `${p.nomeGuerreiro || p.nome}, seu treino começa agora! Cada acerto aumenta seu poder!`,
    materia: 'Escolha sua arena de treino!',
  },
};

// ---------- Utilidades ----------

function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function aplicarTema(tema) {
  if (!TEMAS[tema]) tema = 'capivara';
  if (document.body.dataset.tema !== tema) {
    document.body.dataset.tema = tema;
    cssTema.href = `css/temas/${tema}.css`;
  }
}

function render(html) {
  audio.parar();
  app.innerHTML = html;
  // Adiciona ▶️ em tudo que tiver data-ouvir.
  app.querySelectorAll('[data-ouvir]').forEach(el => {
    el.append(audio.botaoOuvir(el.dataset.ouvir || el.textContent));
  });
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
  const atual = progresso.perfilAtual();
  aplicarTema(atual ? atual.tema : 'capivara');
  render(`
    <h1 data-ouvir="Quem vai estudar hoje?">Quem vai estudar hoje?</h1>
    <div class="grade">
      ${perfis.map(p => `
        <a class="cartao" href="#/p/${p.id}">
          <img src="${TEMAS[p.tema].img}" alt="">
          <span class="titulo">${esc(p.nome)}</span>
          <span class="sub">${TEMAS[p.tema].nome}</span>
        </a>`).join('')}
      <a class="cartao novo" href="#/novo">
        <span class="mais">+</span><span class="titulo">Novo perfil</span>
      </a>
    </div>`);
}

function telaNovoPerfil() {
  const temPerfis = progresso.listarPerfis().length > 0;
  aplicarTema('capivara');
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
    </form>`);
  const f = document.getElementById('f-perfil');
  const campoG = document.getElementById('campo-guerreiro');
  f.addEventListener('change', () => {
    aplicarTema(f.tema.value);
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
      <img class="mascote-anima" src="${t.img}" alt="${t.nome}">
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
    <p class="dica" style="margin-top:1rem">⭐ ${r.pontos} pontos · ✅ ${r.etapas} etapas concluídas</p>
    <div class="acoes">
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

function telaJornada(id, atividadeId, materiaId) {
  const p = comPerfil(id);
  if (!p) return;
  const a = ATIVIDADES.find(x => x.id === atividadeId);
  const m = MATERIAS.find(x => x.id === materiaId);
  if (!a || !m) return ir(`#/p/${id}`);
  const prog = progresso.obterProgresso(p.id, a.id, m.id);
  render(`
    <a class="voltar" href="#/p/${p.id}/${a.id}">← Matérias</a>
    <h1>${m.emoji} ${m.nome}</h1>
    <div class="aviso">
      <p data-ouvir="A jornada está sendo preparada. Volte em breve!">A jornada está sendo preparada. Volte em breve!</p>
      <p class="dica">Etapa atual: ${Math.min(prog.etapaAtual, 50)} de 50</p>
    </div>`);
}

async function telaAudio() {
  const atual = progresso.perfilAtual();
  aplicarTema(atual ? atual.tema : 'capivara');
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
  if (rota === 'p' && args.length === 2) return telaMaterias(args[0], args[1]);
  if (rota === 'p' && args.length === 3) return telaJornada(args[0], args[1], args[2]);
  ir('#/');
}

window.addEventListener('hashchange', rotear);
atualizarBotaoAudio();
rotear();
