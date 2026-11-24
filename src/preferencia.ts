export type Tema = "sistema" | "claro" | "escuro"

export const CHAVE = "viver-melhor:tema"
export const PREFERE_ESCURO = "(prefers-color-scheme: dark)"

export function lerTema(): Tema {
  try {
    const salvo = localStorage.getItem(CHAVE)
    if (salvo === "claro" || salvo === "escuro") return salvo
  } catch {}
  return "sistema"
}

export function salvarTema(tema: Tema) {
  try {
    localStorage.setItem(CHAVE, tema)
  } catch {}
}

export function aplicarTema(tema: Tema) {
  const escuro = tema === "escuro" || (tema === "sistema" && matchMedia(PREFERE_ESCURO).matches)
  document.documentElement.classList.toggle("dark", escuro)
}
