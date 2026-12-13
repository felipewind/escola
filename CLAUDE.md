# Regras do projeto

## Git
- Commits **somente** em nome de Felipe Wind (`git config user.name "Felipe Wind"`, `user.email "felipewind@gmail.com"`). Configure antes do primeiro commit da sessão.
- **Nunca** adicionar `Co-Authored-By`, link de sessão ou qualquer menção ao Claude em commits, código ou arquivos.
- Trabalhar e fazer push **direto na `main`**. Não criar branches nem pull requests.
- Não pedir aprovação ao usuário para commit/push: executar a tarefa até o fim.

## Economia de tokens
- Respostas curtas. Ler só o necessário; editar trechos em vez de reescrever arquivos.
- Não usar subagentes sem o usuário pedir.
- Exercícios de matemática são gerados por código, não escritos à mão.

## Conteúdo
- Tema "Guerreiro" é **original**, no estilo anime de luta. Não usar nomes, personagens, golpes, símbolos ou arte de Dragon Ball ou de qualquer obra existente.
- Mascotes e imagens: SVG próprio, feito no projeto.
- Público: crianças (3º e 6º ano, Brasil). Linguagem simples, positiva, em português do Brasil.

## Técnica
- HTML, CSS e JS puros (módulos ES), sem framework e sem build. Deploy: GitHub Pages a partir da `main` (raiz).
- Persistência só via `js/progresso.js` (localStorage hoje; Cloudflare D1 no futuro).

## Andamento
- O plano está em `PLANO.md`. Ao concluir um item, marcar `[x]` lá no mesmo commit.

## Versão
- Versionamento semântico com pré-release. Versão em `VERSAO` (`js/app.js`, usada no CSS do tema e nos JSON) e escrita fixa nos `?v=` do index.html e de todos os imports em `js/` (trocar todas de uma vez).
- PWA: `sw.js` recebe a versão por `sw.js?v=VERSAO` (registro em `js/app.js`). Arquivo novo em `css/`, `js/`, `dados/` ou `img/` deve entrar na lista `ARQUIVOS` do `sw.js`.
- A cada entrega, incrementar o pré-release (`0.1.0-alpha.N` → `alpha.N+1`; depois beta/rc) e sempre atualizar todos os `?v=` para furar o cache.
- Fases 1–3: `0.1.0-alpha.3`; Fase 4: `0.1.0-rc.1` (atual: ver `VERSAO`). A versão aparece só nas telas de perfil (escolher/criar), que usam o tema `neutro`; Capivara/Guerreiro só depois de escolher o perfil. Correções seguintes: `rc.2`, `rc.3`… Final: `0.1.0`.
