import { Segmentos } from "./Escolha.js"
import { useTema } from "./Provedor.js"
import { Secao } from "./Secao.js"

const OPCOES = [
  { valor: "sistema", rotulo: "Sistema" },
  { valor: "claro", rotulo: "Claro" },
  { valor: "escuro", rotulo: "Escuro" },
] as const

export function SeletorTema() {
  const { tema, mudarTema } = useTema()
  return (
    <Secao titulo="Tema" ajuda="Vale só neste aparelho.">
      <Segmentos titulo="Tema" opcoes={OPCOES} valor={tema} onChange={mudarTema} />
    </Secao>
  )
}
