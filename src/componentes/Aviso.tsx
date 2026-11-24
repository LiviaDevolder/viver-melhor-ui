import { Box, type BoxProps } from "@chakra-ui/react"

/** Algo que pede atenção. O texto precisa dizer o quê: a cor é só reforço. */
export function Aviso(props: BoxProps) {
  return <Box p="3" borderRadius="lg" bg="orange.subtle" color="orange.fg" textStyle="sm" {...props} />
}
