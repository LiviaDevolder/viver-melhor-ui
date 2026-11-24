import { ChakraProvider } from "@chakra-ui/react"
import { createContext, type ReactNode, useContext, useLayoutEffect, useState } from "react"
import { aplicarTema, lerTema, PREFERE_ESCURO, salvarTema, type Tema } from "../preferencia.js"
import { sistema } from "../tema.js"

const ContextoTema = createContext<{ tema: Tema; mudarTema: (t: Tema) => void } | undefined>(undefined)

export function useTema() {
  const contexto = useContext(ContextoTema)
  if (!contexto) throw new Error("useTema precisa estar dentro de <Provedor>")
  return contexto
}

/** Tema dos três apps. Segue o aparelho, a não ser que a pessoa escolha claro ou escuro. */
export function Provedor({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState(lerTema)

  useLayoutEffect(() => {
    const aplicar = () => aplicarTema(tema)
    aplicar()
    const aparelho = matchMedia(PREFERE_ESCURO)
    aparelho.addEventListener("change", aplicar)
    return () => aparelho.removeEventListener("change", aplicar)
  }, [tema])

  const mudarTema = (novo: Tema) => {
    setTema(novo)
    salvarTema(novo)
  }

  return (
    <ContextoTema.Provider value={{ tema, mudarTema }}>
      <ChakraProvider value={sistema}>{children}</ChakraProvider>
    </ContextoTema.Provider>
  )
}
