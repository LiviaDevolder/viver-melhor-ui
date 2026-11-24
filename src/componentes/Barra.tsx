import { Box, type BoxProps } from "@chakra-ui/react"

type Props = Omit<BoxProps, "children"> & {
  /** Tamanho da parte preenchida, de 0 a 1. */
  parte: number
  cor?: BoxProps["bg"]
  /** Risco vertical de comparação (ex.: a média), de 0 a 1. */
  marca?: { parte: number; titulo: string }
}

const porcento = (n: number) => `${Math.min(Math.max(n, 0), 1) * 100}%`

export function Barra({ parte, cor = "colorPalette.solid", marca, ...resto }: Props) {
  return (
    <Box position="relative" h="2" bg="bg.emphasized" borderRadius="full" {...resto}>
      <Box h="full" w={porcento(parte)} bg={cor} borderRadius="full" />
      {marca && (
        <Box position="absolute" top="-1" h="4" w="2px" bg="fg" left={porcento(marca.parte)} title={marca.titulo} />
      )}
    </Box>
  )
}
