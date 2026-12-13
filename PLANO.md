# Plano — Escola

Site educativo para uso da família, publicado no GitHub Pages. Duas crianças: 8 anos (indo para o 3º ano) e 10 anos (indo para o 6º ano). Primeira versão: **modo férias**.

## Fluxo do usuário
1. **Primeiro acesso → criar perfil** (salvo no navegador): nome da criança + tema (Capivara ou Guerreiro).
   - Vários perfis no mesmo navegador; tela inicial lista os perfis para escolher (e botão "novo perfil").
2. **Menu do perfil → escolher atividade.** Hoje: **"3º ano – Férias"** e **"6º ano – Férias"** (lista extensível para módulos futuros).
3. **Escolher matéria:** Matemática ou Português.
4. **Jornada (mapa):** caminho do início ao fim com **50 etapas** por matéria. Etapas concluídas marcadas, a atual destacada, as próximas bloqueadas. Marcos/baús a cada 10 etapas.
5. **Exercício** → acertou, avança na jornada; errou, pode tentar de novo (mostra a resposta certa após 2 erros).

## Temas (só visual; independente do nível)
- **Capivara:** fofo, cores suaves, mascote capivara que comemora e ganha acessórios nos marcos. Mapa: trilha no lago/floresta.
- **Guerreiro (original, estilo anime de luta):** guerreiro de cabelo espetado com aura; "nível de poder" sobe com os acertos; transformações (cor da aura/cabelo) nos marcos; cristais de poder para colecionar; frases de golpe especial em sequências de acertos. Campo "nome do guerreiro". **Nada de nomes/arte de Dragon Ball.** Mapa: trilha por montanhas/arenas de treino.

## Conteúdo
### 3º ano – Férias
- **Matemática (50 etapas, geradas por código):** soma, subtração, multiplicação e divisão simples, dificuldade crescente (números pequenos → maiores; divisão exata).
- **Português (50 etapas):** textos curtos e simples + pergunta de interpretação com alternativas.

### 6º ano – Férias
- **Matemática (50 etapas, geradas por código):** tabuada (2 a 10) evoluindo para operações com números maiores.
- **Português (50 etapas):** textos mais longos; perguntas de inferência, sentido de palavras, ideia principal; complexidade crescente.

Português: cada etapa = 1 pergunta; um texto pode servir a várias etapas seguidas. Formato em `dados/portugues-3ano.json` e `dados/portugues-6ano.json`.

## Recursos comuns
- **Explicação animada ("Como funciona?")**: botão nos exercícios de matemática. Um componente por operação (soma, subtração, multiplicação, divisão), compartilhado pelos dois níveis, com elementos do tema (capivaras/laranjinhas × esferas de energia). Feito com HTML/CSS/SVG animados.
- **Áudio:** botão liga/desliga modo áudio; com ele ligado aparece ▶️ para ouvir texto, pergunta e alternativas. Configuração de voz (vozes pt-BR do navegador) e velocidade. Usa Web Speech API (`speechSynthesis`).
- **Progresso:** salvo por perfil no `localStorage` — etapa atual por matéria, acertos, erros, pontuação, histórico, recompensas. Tela de pontuação. Todo acesso via `js/progresso.js` (troca futura para Cloudflare D1).

## Estrutura
```
index.html              página única, rotas por #hash
css/base.css            layout comum, mobile-first
css/temas/capivara.css  variáveis e estilos do tema
css/temas/guerreiro.css
js/app.js               rotas e telas
js/progresso.js         perfis e progresso (localStorage)
js/audio.js             leitura em voz alta e configurações
js/matematica.js        gerador de exercícios por nível/etapa (determinístico)
js/jornada.js           mapa da jornada
js/explicacoes/         soma.js, subtracao.js, multiplicacao.js, divisao.js
dados/                  portugues-3ano.json, portugues-6ano.json
img/                    SVGs próprios (mascotes, mapa, ícones)
```

## Fases (uma por vez, em sequência; cada uma com commit e push na `main`)
### Fase 1 — Base
- [x] Estrutura de arquivos, `index.html`, rotas
- [x] Criar/escolher perfil (nome + tema)
- [x] Temas Capivara e Guerreiro (CSS + mascotes SVG básicos)
- [x] Menu de atividades (3º ano Férias, 6º ano Férias) e escolha de matéria
- [x] `progresso.js` com perfis e progresso
- [x] `audio.js` + tela de configuração de áudio

### Fase 2 — Jornada e Matemática
- [x] Mapa da jornada com 50 etapas (visual por tema)
- [x] Gerador de exercícios 3º ano e 6º ano
- [x] Tela de exercício com alternativas, acerto/erro e avanço
- [x] Explicações animadas: soma, subtração, multiplicação, divisão

### Fase 3 — Português
- [x] 50 etapas do 3º ano (textos + perguntas)
- [x] 50 etapas do 6º ano (textos + perguntas)
- [x] Tela de leitura + pergunta com áudio

### Fase 4 — Recompensas e acabamento
- [x] Capivara: acessórios nos marcos
- [x] Guerreiro: nível de poder, transformações, cristais, nome do guerreiro
- [x] Tela de pontuação/histórico
- [x] Revisão em celular e computador

### Fase 5 — App instalável (PWA)
- [x] Manifest, ícones (192, 512 e maskable) e tema de cor
- [x] Service worker com cache por versão, funciona sem internet e troca para versão nova sozinho

## Futuro
- Mais módulos além de "Férias" e mais exercícios.
- Migrar progresso para Cloudflare (D1).
