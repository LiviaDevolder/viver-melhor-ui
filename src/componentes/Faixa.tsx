import { Button, HStack, IconButton, Text } from "@chakra-ui/react"
import { useEffect, useRef, useState } from "react"
import { Icone } from "./Icone.js"

/** O que acabou de acontecer, com Desfazer. Com `duracao` (ms) some sozinha, mas espera o mouse em cima ou o foco dentro. */
export function Faixa({ texto, onDesfazer, onFechar, duracao }: { texto: string; onDesfazer?: () => void; onFechar: () => void; duracao?: number }) {
  const [mouse, setMouse] = useState(false)
  const [foco, setFoco] = useState(false)
  const fechar = useRef(onFechar)
  fechar.current = onFechar

  useEffect(() => {
    if (!duracao || mouse || foco) return
    const t = setTimeout(() => fechar.current(), duracao)
    return () => clearTimeout(t)
  }, [texto, onDesfazer, duracao, mouse, foco])

  return (
    <HStack
      role="status"
      bg="bg.inverted"
      color="fg.inverted"
      rounded="xl"
      pointerEvents="auto"
      ps="4"
      pe="1.5"
      py="1.5"
      gap="1"
      onPointerEnter={(e) => e.pointerType === "mouse" && setMouse(true)}
      onPointerLeave={() => setMouse(false)}
      onFocus={() => setFoco(true)}
      onBlur={() => setFoco(false)}
    >
      <Text flex="1" minW="0" lineClamp={2} overflowWrap="anywhere">
        {texto}
      </Text>
      {onDesfazer && (
        <Button
          size="sm"
          px="3"
          variant="plain"
          color="fg.inverted"
          textDecoration="underline"
          onClick={() => {
            onDesfazer()
            onFechar()
          }}
        >
          Desfazer
        </Button>
      )}
      <IconButton size="sm" px="0" variant="plain" color="fg.inverted" aria-label="Fechar aviso" onClick={onFechar}>
        <Icone nome="fechar" />
      </IconButton>
    </HStack>
  )
}
