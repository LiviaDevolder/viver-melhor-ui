import { chakra, type HTMLChakraProps } from "@chakra-ui/react"

/** Traços em um quadro de 24. Círculos são arcos, para cada ícone ser um texto só. */
const TRACOS = {
  nutricao: "M5 19C5 10 10 5 20 4c0 10-5 15-13 14M5 20c2-5 5-8 9-10",
  tarefas: "M4 7l1.5 1.5L8 6M4 16l1.5 1.5L8 15M12 7h8M12 16h8",
  financeiro:
    "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M15 9c-1-1.5-6-1.5-6 .8 0 2.7 6 1.5 6 4.3 0 2.3-5 2.4-6.2.6M12 6v12",
  inicio: "M3 11l9-7 9 7M6 9v11h12V9",
  comecar: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M10 8.5l5.5 3.5-5.5 3.5z",
  ajustes:
    "M4 7h9M19 7h1M4 17h1M11 17h9M13.5 7a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M5.5 17a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
  mes: "M4 20V10M10 20V4M16 20v-7M21 20H3",
  calendario: "M6 5h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM3 10h18M8 3v4M16 3v4",
  metas: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
  dados: "M12 3v11M8 10l4 4 4-4M4 17v3h16v-3",
  hoje: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3 2",
  semana: "M6 5h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM3 10h18M8 3v4M16 3v4",
  compras: "M3 4h3l2 11h10l2-8H7M8 19.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M15.5 19.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
  geladeira: "M9 2h6a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zM6 10h12M9 5.5v2M9 13v3",
  menu: "M4 7h16M4 12h16M4 17h16",
  receitas: "M5 4h14v16H7a2 2 0 01-2-2zM5 18a2 2 0 012-2h12",
  duvidas: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M9.5 9.5a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 16.5v.5",
  buscar: "M4.5 11a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0M16 16l4.5 4.5",
  menos: "M5 12h14",
  certo: "M5 12.5l4.5 4.5L19 7.5",
  mais: "M12 5v14M5 12h14",
  fechar: "M6 6l12 12M18 6L6 18",
  editar: "M4 20l1-4L16 5l3 3L8 19z",
  atencao: "M12 4l9 16H3zM12 10v4M12 17v.5",
  direita: "M9 5l7 7-7 7",
  esquerda: "M15 5l-7 7 7 7",
  cima: "M5 15l7-7 7 7",
  baixo: "M5 9l7 7 7-7",
}

export type NomeIcone = keyof typeof TRACOS

/** Sempre acompanha um texto ou um aria-label: sozinho, é ignorado pelo leitor de tela. */
export function Icone({ nome, tamanho = "1.25rem", ...resto }: HTMLChakraProps<"svg"> & { nome: NomeIcone; tamanho?: string }) {
  return (
    <chakra.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={nome === "certo" ? 3 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      display="block"
      flexShrink={0}
      // "&&" vence o tamanho de ícone que o Button impõe.
      css={{ "&&": { w: tamanho, h: tamanho } }}
      {...resto}
    >
      <path d={TRACOS[nome]} />
    </chakra.svg>
  )
}
