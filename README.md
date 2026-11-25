# viver-melhor-ui

Tema e componentes dos apps Nutrição, Tarefas e Financeiro. Azul marinho, claro e escuro, sem animações. Feito com Chakra UI 3.

`npm run dev` mostra todos os componentes. `npm test` confere o contraste das cores.

## Regras

- **Marinho** é a cor de tudo o que se clica ou está selecionado. É o padrão: não precisa de `colorPalette`.
- **Verde** = feito. **Laranja** = atenção. **Vermelho** = limite ou erro. Sempre com texto ou símbolo junto, nunca só a cor.
- Um botão principal (`solid`) por tela. Seleção sempre com ✓ além da cor. Alvos de toque de pelo menos 44px.
- Cores só pelos tokens (`fg.muted`, `marinho.fg`, `bg.panel`), nunca em hex no app.
- As cores ficam em `src/cores.ts`.

## Peças

- `Casca` + `Tela`: menu ao lado no computador, barra embaixo no celular, topo marinho com o título. `Entrada` é a tela antes do login.
- `Secao`, `Lista` + `Linha` + `Meio`: conteúdo agrupado em cartões.
- `Faixa` (o que acabou de acontecer, com Desfazer), `Caixa` (marcar), `BotaoEscolha`.
- `Cartao`, `Etiqueta`, `Aviso`, `Barra`, `Escolha`, `Segmentos`, `Icone`, `SeletorTema`.
- `Cabecalho` é o topo antigo, mantido para os apps que ainda não usam `Casca`.

## Usar num app

```bash
npm install git+https://github.com/LiviaDevolder/viver-melhor-ui.git#v0.1.0
```

`main.tsx`: importe `viver-melhor-ui/fonte.css` (a fonte vai junto com o app; no PWA, inclua `woff2` em `workbox.globPatterns`) e envolva o app com `<Provedor>`. `vite.config.ts`: acrescente o plugin `viverMelhor()` de `viver-melhor-ui/vite` (evita piscar branco no tema escuro) e, no manifesto do PWA, `...coresDoManifesto`. Coloque `<SeletorTema />` onde a pessoa escolhe o tema.

## Publicar uma mudança

1. Altere o código, rode `npm run check` e `npm test`.
2. Faça o commit, e então `npm version patch` (cria a tag) e `git push --follow-tags`.
3. Em cada app, rode o `npm install` acima com a nova versão. Enquanto isso, os apps continuam na versão antiga.
