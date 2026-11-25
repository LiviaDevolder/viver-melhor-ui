import { Button, type ButtonProps, Fieldset, HStack } from "@chakra-ui/react"
import { Icone } from "./Icone.js"

type Props<T> = {
  titulo: string
  opcoes: readonly { valor: T; rotulo: string }[]
  valor: T | null
  onChange: (v: T) => void
}

/** Um botão de escolha solto, para quando dá para marcar vários. */
export function BotaoEscolha({ marcado, children, ...resto }: ButtonProps & { marcado: boolean }) {
  return (
    <Button type="button" size="sm" variant={marcado ? "solid" : "outline"} aria-pressed={marcado} {...resto}>
      {marcado && <Icone nome="certo" tamanho="1.125rem" />}
      {children}
    </Button>
  )
}

/** Botões em que só um fica marcado. O marcado leva "✓", para não depender só da cor. */
export function Escolha<T extends string | number>(
  props: Props<T> & {
    /** Clicar de novo desmarca. */
    onLimpar?: () => void
  },
) {
  return (
    <Fieldset.Root>
      <Fieldset.Legend textStyle="md" fontWeight="semibold">
        {props.titulo}
      </Fieldset.Legend>
      <HStack wrap="wrap" gap="2" mt="2">
        {props.opcoes.map((o) => {
          const marcado = o.valor === props.valor
          return (
            <BotaoEscolha
              key={o.valor}
              marcado={marcado}
              onClick={() => (marcado && props.onLimpar ? props.onLimpar() : props.onChange(o.valor))}
            >
              {o.rotulo}
            </BotaoEscolha>
          )
        })}
      </HStack>
    </Fieldset.Root>
  )
}

/** Poucas opções curtas lado a lado, numa faixa só. */
export function Segmentos<T extends string | number>(props: Props<T>) {
  return (
    <HStack role="group" aria-label={props.titulo} bg="bg.muted" borderRadius="xl" p="1" gap="1">
      {props.opcoes.map((o) => {
        const marcado = o.valor === props.valor
        return (
          <Button
            key={o.valor}
            type="button"
            size="sm"
            variant="plain"
            flex="1"
            minW="0"
            px="1.5"
            gap="1"
            borderRadius="lg"
            color={marcado ? "marinho.fg" : "fg"}
            fontWeight={marcado ? "bold" : "normal"}
            bg={marcado ? "bg.panel" : "transparent"}
            borderColor={marcado ? "marinho.solid" : "transparent"}
            aria-pressed={marcado}
            onClick={() => props.onChange(o.valor)}
          >
            {marcado && <Icone nome="certo" tamanho="1.125rem" />}
            {o.rotulo}
          </Button>
        )
      })}
    </HStack>
  )
}
