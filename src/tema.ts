import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"
import { cinza, marinho, semanticas } from "./cores.js"

const escala = (cores: Record<string, string>) =>
  Object.fromEntries(Object.entries(cores).map(([tom, value]) => [tom, { value }]))

const FONTE = { value: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' }
const contorno = { borderColor: "border.controle" }
// No dedo, o alvo tem pelo menos 44px. No mouse, os botões continuam compactos.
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
  },
  theme: {
    tokens: {
      colors: { marinho: escala(marinho), gray: escala(cinza) },
      fonts: { body: FONTE, heading: FONTE },
    },
    semanticTokens: {
      colors: semanticas,
      radii: { l1: { value: "{radii.sm}" }, l2: { value: "{radii.lg}" }, l3: { value: "{radii.xl}" } },
    },
    recipes: {
      button: { base: alvoDeToque },
      input: { variants: { variant: { outline: contorno } } },
      textarea: { variants: { variant: { outline: contorno } } },
      checkmark: { variants: { variant: { solid: contorno } } },
    },
    slotRecipes: {
      checkbox: { slots: [], variants: { variant: { solid: { control: contorno } } } },
      nativeSelect: { slots: [], variants: { variant: { outline: { field: contorno } } } },
      combobox: { slots: [], variants: { variant: { outline: { input: contorno } } } },
      tabs: { slots: [], base: { trigger: alvoDeToque } },
    },
  },
})

export const sistema = createSystem(defaultConfig, config)
