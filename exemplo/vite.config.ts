import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { viverMelhor } from "../src/vite.js"

export default defineConfig({ plugins: [react(), viverMelhor()] })
