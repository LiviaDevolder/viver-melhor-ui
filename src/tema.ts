import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"
import { cinza, marinho, semanticas } from "./cores.js"

const escala = (cores: Record<string, string>) =>
  Object.fromEntries(Object.entries(cores).map(([tom, value]) => [tom, { value }]))

// A fonte vem de "viver-melhor-ui/fonte.css"; sem ela, o app continua legível com as do aparelho.
const FONTE = { value: '"Atkinson Hyperlegible Next Variable", Verdana, system-ui, sans-serif' }
const contorno = { borderColor: "border.controle", borderWidth: "1.5px", bg: "bg.panel" }
const campo = { textStyle: "md", px: "3.5" }
// Botão com texto comprido quebra a linha em vez de passar da tela.
const botao = (altura: string, px: string) => ({ h: "auto", minH: altura, minW: altura, px, py: "2", gap: "2", textStyle: "md" })
// No dedo, até os botões menores têm pelo menos 44px.
const alvoDeToque = { "@media (pointer: coarse)": { minH: "11", minW: "11" } }

const config = defineConfig({
  globalCss: {
    html: { colorPalette: "marinho" },
    "*::placeholder, *[data-placeholder]": { color: "fg.muted" },
    // Sem animações, de propósito.
    "*, *::before, *::after": {
      animation: "none !important",
      transition: "none !important",
      scrollBehavior: "auto !important",
    },
    ":focus-visible": { outlineColor: "colorPalette.focusRing" },
    "a:focus-visible": { outlineWidth: "2px", outlineStyle: "solid", outlineOffset: "2px" },
  },
  theme: {
    tokens: {
      colors: { marinho: escala(marinho), gray: escala(cinza) },
      fonts: { body: FONTE, heading: FONTE },
    },
    semanticTokens: {
      colors: semanticas,
      radii: { l1: { value: "{radii.md}" }, l2: { value: "{radii.xl}" }, l3: { value: "{radii.2xl}" } },
    },
    recipes: {
      button: {
        base: { fontWeight: "semibold", whiteSpace: "normal", borderWidth: "1.5px" },
        variants: {
          size: { "2xs": alvoDeToque, xs: alvoDeToque, sm: botao("11", "3.5"), md: botao("12", "4.5"), lg: botao("14", "5") },
          variant: { outline: { borderWidth: "1.5px", color: "fg", _expanded: { bg: "transparent" } } },
        },
      },
      input: { variants: { size: { md: { ...campo, "--input-height": "sizes.12" } }, variant: { outline: contorno } } },
      textarea: { variants: { size: { md: { ...campo, py: "2.5" } }, variant: { outline: contorno } } },
      checkmark: { variants: { variant: { solid: contorno } } },
    },
    slotRecipes: {
      checkbox: { slots: [], variants: { variant: { solid: { control: contorno } } } },
      field: {
        slots: [],
        base: { label: { textStyle: "md", fontWeight: "semibold" }, helperText: { textStyle: "sm" }, errorText: { textStyle: "sm" } },
      },
      nativeSelect: {
        slots: [],
        variants: {
          size: { md: { root: { "--select-field-height": "sizes.12" }, field: { textStyle: "md", ps: "3.5", pe: "10" }, indicator: { insetEnd: "3.5" } } },
          variant: { outline: { field: contorno } },
        },
      },
      // Janela: título e botões em painel, conteúdo sobre o fundo.
      dialog: {
        slots: [],
        base: {
          content: { bg: "bg", textStyle: "md", overflow: "hidden" },
          header: {
            bg: "bg.panel",
            borderBottomWidth: "1px",
            alignItems: "center",
            justifyContent: "space-between",
            ps: "5",
            pe: "2",
            pt: "calc(0.875rem + env(safe-area-inset-top))",
            pb: "3.5",
          },
          body: { px: "4", pt: "5", pb: "6" },
          footer: {
            bg: "bg.panel",
            borderTopWidth: "1px",
            flexWrap: "wrap",
            gap: "2.5",
            px: "4",
            pt: "3.5",
            pb: "calc(0.875rem + env(safe-area-inset-bottom))",
          },
          title: { fontSize: "1.3125rem", fontWeight: "bold", lineHeight: "1.2" },
        },
      },
      combobox: { slots: [], variants: { variant: { outline: { input: contorno } } } },
      tabs: { slots: [], base: { trigger: alvoDeToque } },
    },
  },
})

export const sistema = createSystem(defaultConfig, config)
