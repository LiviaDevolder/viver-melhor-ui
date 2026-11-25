import { Box, type BoxProps, HStack, type StackProps } from "@chakra-ui/react"
import { Cartao } from "./Cartao.js"
import { Icone } from "./Icone.js"

/** Linhas agrupadas num cartão, separadas por um traço. Use com <Linha>. */
export function Lista(props: BoxProps) {
  return (
    <Cartao
      as="ul"
      listStyleType="none"
      p="0"
      css={{ "& > *": { px: "4" }, "& > * + *": { borderTopWidth: "1px" } }}
      {...props}
    />
  )
}

/** Uma linha da lista. Com `href`, a linha inteira abre outra tela. */
export function Linha({ href, children, ...resto }: StackProps & { href?: string }) {
  const linha = { gap: "3", minH: "14", py: "2", minW: "0" }
  if (!href)
    return (
      <HStack as="li" {...linha} {...resto}>
        {children}
      </HStack>
    )
  return (
    <li>
      <HStack asChild {...linha} _hover={{ textDecoration: "underline" }} {...resto}>
        <a href={href}>
          {children}
          <Icone nome="direita" tamanho="1.125rem" />
        </a>
      </HStack>
    </li>
  )
}

/** A parte da linha que ocupa o espaço que sobra. */
export function Meio(props: BoxProps) {
  return <Box flex="1" minW="0" overflowWrap="anywhere" {...props} />
}
