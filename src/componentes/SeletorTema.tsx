import { Escolha } from "./Escolha.js"
import { useTema } from "./Provedor.js"

const OPCOES = [
  { valor: "sistema", rotulo: "Igual ao aparelho" },
  { valor: "claro", rotulo: "Claro" },
  { valor: "escuro", rotulo: "Escuro" },
] as const

export function SeletorTema() {
  const { tema, mudarTema } = useTema()
  return <Escolha titulo="Tema" opcoes={OPCOES} valor={tema} onChange={mudarTema} />
}
