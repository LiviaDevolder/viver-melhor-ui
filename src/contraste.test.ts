import { defaultConfig } from "@chakra-ui/react"
import { describe, expect, it } from "vitest"
import { semanticas } from "./cores.js"
import { sistema } from "./tema.js"

type Modo = "_light" | "_dark"

// Segue as referências ({colors.x}) até chegar na cor, primeiro no nosso tema e depois no do Chakra.
function cor(nome: string, modo: Modo): string {
  if (nome.startsWith("#")) return nome
  if (nome === "white") return "#ffffff"
  const partes = nome.split(".")
  const achar = (raiz: any) => {
    const no = partes.reduce((o, p) => o?.[p], raiz)
    return (no?.DEFAULT ?? no)?.value?.[modo]
  }
  const valor = achar(semanticas) ?? achar(defaultConfig.theme!.semanticTokens!.colors)
  if (valor) return cor(valor.replace(/^\{colors\.(.*)\}$/, "$1"), modo)
  const base = sistema.token(`colors.${nome}`)
  if (!base?.startsWith("#")) throw new Error(`Cor desconhecida: ${nome} → ${base}`)
  return base
}

function luminancia(hex: string) {
  const h = hex.length === 4 ? hex.replace(/[^#]/g, "$&$&") : hex
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contraste(a: string, b: string, modo: Modo) {
  const [x, y] = [luminancia(cor(a, modo)), luminancia(cor(b, modo))]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

const FUNDOS = ["bg", "bg.subtle", "bg.panel"]
const PALETAS = ["marinho", "gray", "green", "orange", "red", "topo"]

const TEXTOS: [string, string][] = [
  ...["fg", "fg.muted", "fg.subtle", "marinho.fg", "gray.fg", "green.fg", "orange.fg", "red.fg"].flatMap((t) =>
    FUNDOS.map((f): [string, string] => [t, f]),
  ),
  ["fg.inverted", "bg.inverted"],
  ["topo.fg", "topo.bg"],
  ["topo.leve", "topo.bg"],
  ["topo.fg", "topo.subtle"],
  ["topo.fg", "topo.muted"],
  ["fg.muted", "bg.muted"],
  ["fg", "bg.muted"],
  ["marinho.fg", "bg.panel"],
  ["fg", "marinho.subtle"],
  ...PALETAS.flatMap((p): [string, string][] => [
    [`${p}.contrast`, `${p}.solid`],
    [`${p}.fg`, `${p}.subtle`],
  ]),
]

const CONTORNOS: [string, string][] = [
  ...["border.controle", "marinho.border", "gray.border", "green.solid", "marinho.focusRing", "gray.focusRing", "marinho.solid"].flatMap((t) =>
    FUNDOS.map((f): [string, string] => [t, f]),
  ),
  ["topo.border", "topo.bg"],
  ["bg.panel", "green.solid"],
  ["topo.focusRing", "topo.bg"],
]

describe.each<Modo>(["_light", "_dark"])("tema %s", (modo) => {
  it.each(TEXTOS)("texto %s sobre %s", (t, f) => expect(contraste(t, f, modo)).toBeGreaterThanOrEqual(4.5))
  it.each(CONTORNOS)("contorno %s sobre %s", (t, f) => expect(contraste(t, f, modo)).toBeGreaterThanOrEqual(3))
})
