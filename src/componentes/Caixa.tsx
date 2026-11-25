import { Center } from "@chakra-ui/react"
import { Icone } from "./Icone.js"

/** Caixa de marcar de 28px, com 44px para tocar. `rotulo` é o que o leitor de tela diz. */
export function Caixa(props: { marcado: boolean | "parcial"; rotulo: string; disabled?: boolean; onChange: (marcado: boolean) => void }) {
  const { marcado } = props
  return (
    <Center
      as="button"
      // @ts-expect-error: atributos de <button>, que o tipo de Center não conhece.
      type="button"
      disabled={props.disabled}
      role="checkbox"
      aria-checked={marcado === "parcial" ? "mixed" : marcado}
      aria-label={props.rotulo}
      onClick={() => props.onChange(marcado !== true)}
      // O desenho ocupa 28px na linha; a área de toque passa dele.
      m="-2"
      flexShrink="0"
      w="11"
      h="11"
      borderRadius="xl"
      cursor="pointer"
      _disabled={{ opacity: "0.5", cursor: "default" }}
      _focusVisible={{ outlineWidth: "2px", outlineStyle: "solid" }}
    >
      <Center
        as="span"
        w="1.75rem"
        h="1.75rem"
        borderRadius="9px"
        borderWidth="2px"
        borderColor={marcado ? "green.solid" : "border.controle"}
        bg={marcado ? "green.solid" : "transparent"}
        color="bg.panel"
      >
        {marcado && <Icone nome={marcado === "parcial" ? "menos" : "certo"} tamanho="1.125rem" />}
      </Center>
    </Center>
  )
}
