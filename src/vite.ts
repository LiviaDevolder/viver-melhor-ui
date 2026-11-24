import { corDoTopo, fundo } from "./cores.js"
import { CHAVE, PREFERE_ESCURO } from "./preferencia.js"

/** Cores para o manifesto do PWA. */
export const coresDoManifesto = { background_color: fundo.claro, theme_color: corDoTopo }

// Roda antes de o app carregar, para não piscar branco quando o tema é escuro.
const script = `(function(){var t;try{t=localStorage.getItem("${CHAVE}")}catch(e){}document.documentElement.classList.toggle("dark",t==="escuro"||(t!=="claro"&&matchMedia("${PREFERE_ESCURO}").matches))})()`
const estilo = `html{background:${fundo.claro};color-scheme:light}html.dark{background:${fundo.escuro};color-scheme:dark}`

export function viverMelhor() {
  return {
    name: "viver-melhor-ui",
    transformIndexHtml: () => [
      { tag: "meta", attrs: { name: "theme-color", content: corDoTopo }, injectTo: "head-prepend" as const },
      { tag: "style", children: estilo, injectTo: "head-prepend" as const },
      { tag: "script", children: script, injectTo: "head-prepend" as const },
    ],
  }
}
