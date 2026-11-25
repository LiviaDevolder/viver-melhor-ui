import { HStack, type StackProps } from "@chakra-ui/react"
import { Icone } from "./Icone.js"

const TONS = {
  acao: { bg: "marinho.subtle", color: "marinho.fg" },
  feito: { bg: "green.subtle", color: "green.fg" },
  atencao: { bg: "orange.subtle", color: "orange.fg" },
  limite: { bg: "red.subtle", color: "red.fg" },
  cinza: { bg: "bg.muted", color: "fg.muted" },
}

/** Um estado em poucas palavras. "feito" leva "✓"; os outros dependem do texto, nunca só da cor. */
export function Etiqueta({ tom = "acao", children, ...resto }: StackProps & { tom?: keyof typeof TONS }) {
  return (
    <HStack
      as="span"
      display="inline-flex"
      gap="1"
      px="2.5"
      py="0.5"
      borderRadius="full"
      textStyle="sm"
      fontWeight="semibold"
      whiteSpace="nowrap"
      flexShrink="0"
      {...TONS[tom]}
      {...resto}
    >
      {tom === "feito" && <Icone nome="certo" tamanho="0.9375rem" />}
      {children}
    </HStack>
  )
}
