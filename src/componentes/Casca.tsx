import { Box, Flex, Grid, Heading, HStack, Stack, Text } from "@chakra-ui/react"
import { Global } from "@emotion/react"
import { createContext, type ReactNode, useContext } from "react"
import { Icone, type NomeIcone } from "./Icone.js"

export interface ItemNavegacao {
  href: string
  rotulo: string
  icone: NomeIcone
  atual?: boolean
  /** Só na barra do celular ou só no menu do computador. Sem isto, nos dois. */
  em?: "celular" | "computador"
}

type Marca = { nome: string; icone: NomeIcone; detalhe?: ReactNode }

const ContextoMarca = createContext<Marca | undefined>(undefined)

/** Moldura do app: menu ao lado no computador, barra fixa embaixo no celular. Dentro dela, uma <Tela>. */
export function Casca({ itens, children, ...marca }: Marca & { itens: ItemNavegacao[]; children: ReactNode }) {
  const naBarra = itens.filter((i) => i.em !== "computador")
  return (
    <ContextoMarca.Provider value={marca}>
      {/* O foco do teclado não pode parar atrás da barra de baixo. */}
      <Global styles={{ "@media (max-width: 47.99rem)": { html: { scrollPaddingBottom: "6rem" } } }} />
      <Flex minH="100dvh">
        <Menu itens={itens.filter((i) => i.em !== "celular")} marca={marca} />
        <Flex direction="column" flex="1" minW="0">
          {children}
          {naBarra.length > 0 && <BarraInferior itens={naBarra} />}
        </Flex>
      </Flex>
    </ContextoMarca.Provider>
  )
}

function Menu({ itens, marca }: { itens: ItemNavegacao[]; marca: Marca }) {
  return (
    <Stack
      as="nav"
      aria-label="Seções"
      hideBelow="md"
      colorPalette="topo"
      bg="topo.bg"
      color="topo.fg"
      w="14.5rem"
      flexShrink="0"
      gap="1.5"
      px="4"
      py="7"
      position="sticky"
      top="0"
      h="100dvh"
      overflowY="auto"
    >
      <HStack gap="2.5" px="3" pb="5" fontSize="1.25rem" fontWeight="bold">
        <Icone nome={marca.icone} tamanho="1.5rem" />
        {marca.nome}
      </HStack>
      {itens.map((i) => (
        <HStack
          key={i.href}
          asChild
          gap="3"
          minH="12"
          px="3"
          borderRadius="xl"
          color={i.atual ? "topo.fg" : "topo.leve"}
          bg={i.atual ? "topo.muted" : undefined}
          fontWeight={i.atual ? "bold" : undefined}
          _hover={{ textDecoration: "underline" }}
        >
          <a href={i.href} aria-current={i.atual ? "page" : undefined}>
            <Icone nome={i.icone} />
            {i.rotulo}
          </a>
        </HStack>
      ))}
      {marca.detalhe && (
        <Text px="3" mt="auto" textStyle="sm" color="topo.leve">
          {marca.detalhe}
        </Text>
      )}
    </Stack>
  )
}

function BarraInferior({ itens }: { itens: ItemNavegacao[] }) {
  return (
    <Grid
      as="nav"
      aria-label="Seções"
      hideFrom="md"
      autoFlow="column"
      autoColumns="1fr"
      bg="bg.panel"
      borderTopWidth="1px"
      px="1.5"
      pt="1.5"
      pb="max(0.75rem, env(safe-area-inset-bottom))"
      position="sticky"
      bottom="0"
      zIndex="docked"
    >
      {itens.map((i) => (
        <Stack
          key={i.href}
          asChild
          align="center"
          gap="0.5"
          px="0.5"
          py="1"
          borderRadius="lg"
          fontSize="0.8125rem"
          color={i.atual ? "marinho.fg" : "fg.muted"}
          fontWeight={i.atual ? "bold" : undefined}
        >
          <a href={i.href} aria-current={i.atual ? "page" : undefined}>
            <Box as="span" px="4" py="1" borderRadius="full" bg={i.atual ? "marinho.subtle" : undefined}>
              <Icone nome={i.icone} tamanho="1.375rem" />
            </Box>
            {i.rotulo}
          </a>
        </Stack>
      ))}
    </Grid>
  )
}

/** Uma tela dentro da <Casca>: topo marinho no celular, título simples no computador. */
export function Tela(props: {
  titulo: string
  detalhe?: ReactNode
  /** Tela de segundo nível: de onde ela veio. */
  voltar?: { href: string; rotulo: string }
  /** O botão principal (e os que ficam ao lado dele no computador). */
  acoes?: ReactNode
  /** Largura do conteúdo no computador. */
  maxW?: string
  children: ReactNode
}) {
  const marca = useContext(ContextoMarca)
  const { voltar } = props
  return (
    <>
      <Stack
        as="header"
        colorPalette={{ base: "topo", md: "marinho" }}
        bg={{ base: "topo.bg", md: "transparent" }}
        color={{ base: "topo.fg", md: "fg" }}
        gap={{ base: "3.5", md: "1" }}
        px={{ base: "5", md: "8" }}
        pt={{ base: "calc(1.25rem + env(safe-area-inset-top))", md: "8" }}
        pb={{ base: "1.375rem", md: "0" }}
        w="full"
        maxW={{ md: "7xl" }}
      >
        {voltar ? (
          <HStack asChild alignSelf="start" minH="11" my="-2.5" gap="2.5" textStyle="sm" fontWeight="semibold" color={{ base: "topo.leve", md: "marinho.fg" }}>
            <a href={voltar.href}>
              <Icone nome="esquerda" />
              {voltar.rotulo}
            </a>
          </HStack>
        ) : (
          marca && (
            <HStack hideFrom="md" gap="2.5" fontSize="0.9375rem" fontWeight="semibold" color="topo.leve">
              <Icone nome={marca.icone} />
              {marca.nome}
              {marca.detalhe && <Box ms="auto">{marca.detalhe}</Box>}
            </HStack>
          )
        )}
        <Flex direction={{ base: "column", md: "row" }} justify="space-between" align={{ md: "center" }} wrap={{ md: "wrap" }} gap="3.5">
          <Box minW="0" overflowWrap="anywhere">
            <Heading as="h1" fontSize={{ base: "1.75rem", md: "1.875rem" }} fontWeight="bold" lineHeight="1.15" letterSpacing="-0.01em">
              {props.titulo}
            </Heading>
            {props.detalhe && <Text color={{ base: "topo.leve", md: "fg.muted" }}>{props.detalhe}</Text>}
          </Box>
          {props.acoes && (
            <Flex direction={{ base: "column", md: "row" }} gap="2.5">
              {props.acoes}
            </Flex>
          )}
        </Flex>
      </Stack>
      <Box as="main" flex="1" w="full" maxW={props.maxW ? { md: `calc(${props.maxW} + 4rem)` } : { md: "7xl" }} px={{ base: "4", md: "8" }} py={{ base: "5", md: "6" }}>
        <Stack gap={{ base: "5", md: "6" }}>{props.children}</Stack>
      </Box>
    </>
  )
}

/** Primeira tela, antes de entrar na conta. */
export function Entrada(props: { nome: string; icone: NomeIcone; frase: string; children: ReactNode }) {
  return (
    <Flex
      as="main"
      colorPalette="topo"
      bg="topo.bg"
      color="topo.fg"
      minH="100dvh"
      justify="center"
      px="6"
      pt={{ base: "7.5rem", md: "6" }}
      pb={{ base: "max(3rem, env(safe-area-inset-bottom))", md: "6" }}
    >
      <Flex direction="column" justify={{ base: "space-between", md: "center" }} gap="12" w="full" maxW="md">
        <Stack gap="5">
          <Flex w="5.5rem" h="5.5rem" borderRadius="1.5rem" bg="topo.muted" align="center" justify="center">
            <Icone nome={props.icone} tamanho="3rem" />
          </Flex>
          <Heading as="h1" fontSize="2.5rem" fontWeight="bold" lineHeight="1.1">
            {props.nome}
          </Heading>
          <Text fontSize="1.1875rem" color="topo.leve">
            {props.frase}
          </Text>
        </Stack>
        <Stack gap="4">{props.children}</Stack>
      </Flex>
    </Flex>
  )
}
