import { Center } from "@chakra-ui/react"
import type { ReactNode } from "react"

/** Tela inteira com uma mensagem só: entrar, carregando, erro. */
export function Mensagem({ children }: { children: ReactNode }) {
  return (
    <Center minH="100dvh" p="6">
      {children}
    </Center>
  )
}
