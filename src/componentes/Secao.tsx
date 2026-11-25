import { Box, Heading, HStack, Stack, Text, type StackProps } from "@chakra-ui/react"
import type { ReactNode } from "react"

export function Secao({ titulo, ajuda, valor, children, ...resto }: Omit<StackProps, "title"> & { titulo: string; ajuda?: ReactNode; /** À direita do título. */ valor?: ReactNode }) {
  return (
    <Stack as="section" gap="2.5" {...resto}>
      <Box>
        <HStack justify="space-between" align="baseline" gap="3">
          <Heading as="h2" minW="0" fontSize="1.1875rem" lineHeight="1.45" fontWeight="bold">
            {titulo}
          </Heading>
          {valor && (
            <Text as="span" fontWeight="bold" fontVariantNumeric="tabular-nums" whiteSpace="nowrap">
              {valor}
            </Text>
          )}
        </HStack>
        {ajuda && (
          <Text textStyle="sm" color="fg.muted">
            {ajuda}
          </Text>
        )}
      </Box>
      {children}
    </Stack>
  )
}
