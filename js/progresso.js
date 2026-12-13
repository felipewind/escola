// Perfis e progresso. Único ponto de persistência do site.
// Hoje usa localStorage; no futuro pode trocar para Cloudflare D1 mantendo esta API.

const CHAVE = 'escola:v1';
const TEMAS = ['capivara', 'guerreiro'];

function vazio() {
  return { perfis: [], perfilAtual: null, config: {} };
}

function ler() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE));
    return dados && Array.isArray(dados.perfis) ? { ...vazio(), ...dados } : vazio();
  } catch {
    return vazio();
  }
}

function gravar(dados) {
  localStorage.setItem(CHAVE, JSON.stringify(dados));
}

function novoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// ---------- Perfis ----------

export function listarPerfis() {
  return ler().perfis;
}

export function obterPerfil(id) {
  return ler().perfis.find(p => p.id === id) || null;
}

export function criarPerfil({ nome, tema, nomeGuerreiro = '' }) {
  nome = String(nome || '').trim().slice(0, 30);
  if (!nome) throw new Error('Digite um nome.');
  if (!TEMAS.includes(tema)) tema = TEMAS[0];
  const dados = ler();
  const perfil = {
    id: novoId(),
    nome,
    tema,
    nomeGuerreiro: String(nomeGuerreiro || '').trim().slice(0, 30),
    criadoEm: new Date().toISOString(),
    progresso: {},   // { "<atividade>/<materia>": {...} }
    recompensas: [],
  };
  dados.perfis.push(perfil);
  dados.perfilAtual = perfil.id;
  gravar(dados);
  return perfil;
}

export function atualizarPerfil(id, mudancas) {
  const dados = ler();
  const p = dados.perfis.find(x => x.id === id);
  if (!p) return null;
  for (const campo of ['nome', 'tema', 'nomeGuerreiro']) {
    if (campo in mudancas) p[campo] = String(mudancas[campo]).trim().slice(0, 30);
  }
  if (!TEMAS.includes(p.tema)) p.tema = TEMAS[0];
  gravar(dados);
  return p;
}

export function removerPerfil(id) {
  const dados = ler();
  dados.perfis = dados.perfis.filter(p => p.id !== id);
  if (dados.perfilAtual === id) dados.perfilAtual = null;
  gravar(dados);
}

export function selecionarPerfil(id) {
  const dados = ler();
  dados.perfilAtual = id;
  gravar(dados);
}

export function perfilAtual() {
  const dados = ler();
  return dados.perfis.find(p => p.id === dados.perfilAtual) || null;
}

// ---------- Progresso por atividade/matéria ----------

function progressoVazio() {
  return { etapaAtual: 1, concluidas: [], acertos: 0, erros: 0, pontos: 0, historico: [] };
}

export function obterProgresso(perfilId, atividade, materia) {
  const p = obterPerfil(perfilId);
  if (!p) return progressoVazio();
  return { ...progressoVazio(), ...(p.progresso[`${atividade}/${materia}`] || {}) };
}

// Registra uma resposta. Se acertou, conclui a etapa e avança.
export function registrarResposta(perfilId, atividade, materia, { etapa, acertou, pontos = 0 }) {
  const dados = ler();
  const p = dados.perfis.find(x => x.id === perfilId);
  if (!p) return null;
  const chave = `${atividade}/${materia}`;
  const prog = { ...progressoVazio(), ...(p.progresso[chave] || {}) };
  if (acertou) {
    prog.acertos++;
    prog.pontos += pontos;
    if (!prog.concluidas.includes(etapa)) prog.concluidas.push(etapa);
    if (etapa >= prog.etapaAtual) prog.etapaAtual = etapa + 1;
  } else {
    prog.erros++;
  }
  prog.historico.push({ etapa, acertou, data: new Date().toISOString() });
  if (prog.historico.length > 500) prog.historico = prog.historico.slice(-500);
  p.progresso[chave] = prog;
  gravar(dados);
  return prog;
}

export function adicionarRecompensa(perfilId, recompensa) {
  const dados = ler();
  const p = dados.perfis.find(x => x.id === perfilId);
  if (!p) return;
  if (!p.recompensas.includes(recompensa)) p.recompensas.push(recompensa);
  gravar(dados);
}

export function resumo(perfilId) {
  const p = obterPerfil(perfilId);
  const total = { acertos: 0, erros: 0, pontos: 0, etapas: 0 };
  if (!p) return total;
  for (const prog of Object.values(p.progresso)) {
    total.acertos += prog.acertos || 0;
    total.erros += prog.erros || 0;
    total.pontos += prog.pontos || 0;
    total.etapas += (prog.concluidas || []).length;
  }
  return total;
}

// ---------- Configurações gerais (ex.: áudio) ----------

export function obterConfig(nome, padrao = {}) {
  return { ...padrao, ...(ler().config[nome] || {}) };
}

export function salvarConfig(nome, valor) {
  const dados = ler();
  dados.config[nome] = valor;
  gravar(dados);
}
