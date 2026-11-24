import { Box, Container, Heading, HStack, Text } from "@chakra-ui/react"
import type { ReactNode } from "react"

/** Barra do topo: igual nos três apps, nos dois temas. Mudam o nome e as ações. */
export function Cabecalho(props: { nome: string; href?: string; detalhe?: ReactNode; maxW?: string; children?: ReactNode }) {
  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="docked"
      colorPalette="topo"
      bg="topo.bg"
      color="topo.fg"
      pt="env(safe-area-inset-top)"
    >
      <Container maxW={props.maxW ?? "6xl"} px={{ base: "4", md: "6" }} py="2">
        <HStack gap="2" wrap="wrap" justify="space-between" minH="9">
          <HStack gap="3">
            <Heading as="h1" size="lg">
              {props.href ? <a href={props.href}>{props.nome}</a> : props.nome}
            </Heading>
            {props.detalhe && <Text textStyle="xs">{props.detalhe}</Text>}
          </HStack>
          {props.children && (
            <HStack gap="2" wrap="wrap">
              {props.children}
            </HStack>
          )}
        </HStack>
      </Container>
    </Box>
  )
}
