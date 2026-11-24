# viver-melhor-ui

Tema e componentes dos apps Nutrição, Tarefas e Financeiro. Azul marinho, claro e escuro, sem animações. Feito com Chakra UI 3.

`npm run dev` mostra todos os componentes. `npm test` confere o contraste das cores.

## Regras

- **Marinho** é a cor de tudo o que se clica ou está selecionado. É o padrão: não precisa de `colorPalette`.
- **Verde** = feito. **Laranja** = atenção. **Vermelho** = limite ou erro. Sempre com texto ou símbolo junto, nunca só a cor.
- Cores só pelos tokens (`fg.muted`, `marinho.fg`, `bg.panel`), nunca em hex no app.
- As cores ficam em `src/cores.ts`.

## Usar num app

```bash
npm install git+https://github.com/LiviaDevolder/viver-melhor-ui.git#v0.1.0
```

`main.tsx`: envolva o app com `<Provedor>`. `vite.config.ts`: acrescente o plugin `viverMelhor()` de `viver-melhor-ui/vite` (evita piscar branco no tema escuro) e, no manifesto do PWA, `...coresDoManifesto`. Coloque `<SeletorTema />` onde a pessoa escolhe o tema.

## Publicar uma mudança

1. Altere o código, rode `npm run check` e `npm test`.
2. Faça o commit, e então `npm version patch` (cria a tag) e `git push --follow-tags`.
3. Em cada app, rode o `npm install` acima com a nova versão. Enquanto isso, os apps continuam na versão antiga.
