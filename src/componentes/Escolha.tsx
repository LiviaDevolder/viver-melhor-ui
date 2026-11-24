import { Button, Fieldset, HStack } from "@chakra-ui/react"

/** Botões em que só um fica marcado. O marcado leva "✓", para não depender só da cor. */
export function Escolha<T extends string | number>(props: {
  titulo: string
  opcoes: readonly { valor: T; rotulo: string }[]
  valor: T | null
  onChange: (v: T) => void
  /** Clicar de novo desmarca. */
  onLimpar?: () => void
}) {
  return (
    <Fieldset.Root>
      <Fieldset.Legend textStyle="sm" fontWeight="medium">
        {props.titulo}
      </Fieldset.Legend>
      <HStack wrap="wrap" gap="2" mt="1.5">
        {props.opcoes.map((o) => {
          const marcado = o.valor === props.valor
          return (
            <Button
              key={o.valor}
              type="button"
              size="sm"
              variant={marcado ? "solid" : "outline"}
              colorPalette={marcado ? "marinho" : "gray"}
              aria-pressed={marcado}
              onClick={() => (marcado && props.onLimpar ? props.onLimpar() : props.onChange(o.valor))}
            >
              {marcado && "✓ "}
              {o.rotulo}
            </Button>
          )
        })}
      </HStack>
    </Fieldset.Root>
  )
}
