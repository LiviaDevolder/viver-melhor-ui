import { Box, HStack, type StackProps } from "@chakra-ui/react"
import { Icone } from "./Icone.js"

/** Algo que pede atenção. O texto precisa dizer o quê: a cor e o desenho são só reforço. */
export function Aviso({ children, ...resto }: StackProps) {
  return (
    <HStack align="start" gap="2.5" p="3.5" borderRadius="xl" bg="orange.subtle" color="orange.fg" {...resto}>
      <Icone nome="atencao" tamanho="1.375rem" />
      <Box minW="0">{children}</Box>
    </HStack>
  )
}
