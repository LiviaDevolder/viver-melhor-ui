// As cores dos três apps moram aqui. Sem dependências: o plugin do Vite também lê este arquivo.

export const marinho = {
  50: "#f3f6fb",
  100: "#e4ebf6",
  200: "#c9d6ec",
  300: "#a3b9dd",
  400: "#7493c7",
  500: "#4f72ad",
  600: "#385a94",
  700: "#284677",
  800: "#1b3560",
  900: "#12264a",
  950: "#0a1730",
}

/** Cinzas com um leve tom marinho, no lugar dos cinzas do Chakra. */
export const cinza = {
  50: "#f6f8fb",
  100: "#eceff5",
  200: "#dce2eb",
  300: "#c2cbd9",
  400: "#98a4b8",
  500: "#647087",
  600: "#4f5d75",
  700: "#3a475e",
  800: "#263349",
  900: "#182438",
  950: "#0f1929",
}

/** Nem branco nem preto puros: menos brilho na tela cheia. */
export const fundo = { claro: "#fafbfd", escuro: "#0b1424" }
export const texto = { claro: "#121c2e", escuro: "#e6ebf3" }

/** Barra do topo, ícones e barra de status do celular. */
export const corDoTopo = marinho[900]

const par = (claro: string, escuro: string) => ({ value: { _light: claro, _dark: escuro } })
const c = (nome: string) => `{colors.${nome}}`

/** Cores com significado: o sólido escurece no claro para o texto branco ficar legível. */
const significado = (nome: string) => ({
  solid: par(c(`${nome}.700`), c(`${nome}.300`)),
  contrast: par("#ffffff", c(`${nome}.950`)),
  fg: par(c(`${nome}.700`), c(`${nome}.300`)),
})

export const semanticas = {
  bg: {
    DEFAULT: par(fundo.claro, fundo.escuro),
    subtle: par(c("gray.50"), c("gray.950")),
    muted: par(c("gray.100"), c("gray.900")),
    emphasized: par(c("gray.200"), c("gray.800")),
    panel: par("#ffffff", c("gray.950")),
    inverted: par(c("marinho.900"), c("marinho.100")),
  },
  fg: {
    DEFAULT: par(texto.claro, texto.escuro),
    muted: par(c("gray.600"), c("gray.400")),
    subtle: par(c("gray.500"), c("gray.400")),
    inverted: par("#ffffff", c("marinho.950")),
  },
  border: {
    DEFAULT: par(c("gray.200"), c("gray.800")),
    subtle: par(c("gray.100"), c("gray.900")),
    /** Contorno de campos e botões: precisa ser visível, ao contrário do contorno dos cartões. */
    controle: par("#7d8aa0", "#66748c"),
  },
  marinho: {
    solid: par(c("marinho.800"), c("marinho.300")),
    contrast: par("#ffffff", c("marinho.950")),
    fg: par(c("marinho.800"), c("marinho.200")),
    subtle: par(c("marinho.100"), c("marinho.900")),
    muted: par(c("marinho.200"), c("marinho.800")),
    emphasized: par(c("marinho.300"), c("marinho.700")),
    border: par("#7188b0", "#627aa5"),
    focusRing: par(c("marinho.600"), c("marinho.300")),
  },
  /** Para o que fica em cima da barra marinho do topo. */
  topo: {
    bg: par(corDoTopo, corDoTopo),
    solid: par("#ffffff", c("marinho.200")),
    contrast: par(c("marinho.900"), c("marinho.950")),
    fg: par("#ffffff", c("marinho.50")),
    subtle: par(c("marinho.800"), c("marinho.800")),
    muted: par(c("marinho.700"), c("marinho.700")),
    emphasized: par(c("marinho.600"), c("marinho.600")),
    border: par(c("marinho.400"), c("marinho.400")),
    focusRing: par(c("marinho.200"), c("marinho.200")),
  },
  gray: {
    border: par("#7d8aa0", "#66748c"),
    focusRing: par(c("marinho.600"), c("marinho.300")),
  },
  green: significado("green"),
  orange: significado("orange"),
  red: significado("red"),
}
