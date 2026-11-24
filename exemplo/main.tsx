import { Badge, Button, Checkbox, Container, Heading, HStack, Input, NativeSelect, Stack, Tabs, Text } from "@chakra-ui/react"
import { useState } from "react"
import ReactDOM from "react-dom/client"
import { Aviso, Barra, Cabecalho, Cartao, Escolha, Provedor, SeletorTema } from "../src/index.js"

function Exemplo() {
  const [tempo, setTempo] = useState(15)
  return (
    <>
      <Cabecalho nome="Exemplo" detalhe="modo teste">
        <Button size="sm">Ação principal</Button>
        <Button size="sm" variant="outline">
          Outra ação
        </Button>
      </Cabecalho>
      <Container maxW="6xl" px={{ base: "4", md: "6" }} py="6">
        <Stack gap="6">
          <SeletorTema />
          <Escolha titulo="Tempo" valor={tempo} onChange={setTempo} opcoes={[5, 15, 30].map((n) => ({ valor: n, rotulo: `${n} min` }))} />
          <HStack wrap="wrap">
            {(["solid", "subtle", "outline", "ghost"] as const).map((v) => (
              <Button key={v} variant={v}>
                {v}
              </Button>
            ))}
            <Button disabled>desligado</Button>
          </HStack>
          <HStack wrap="wrap">
            <Badge colorPalette="marinho">agora</Badge>
            <Badge colorPalette="green">feito</Badge>
            <Badge colorPalette="orange">no limite</Badge>
            <Badge colorPalette="red">passou do limite</Badge>
          </HStack>
          <Cartao>
            <Stack gap="3">
              <Heading size="md">Cartão</Heading>
              <Text color="fg.muted">Texto de apoio</Text>
              <Barra parte={0.6} marca={{ parte: 0.45, titulo: "Média" }} />
              <Input placeholder="Campo de texto" />
              <NativeSelect.Root>
                <NativeSelect.Field>
                  <option>Lista</option>
                </NativeSelect.Field>
                <NativeSelect.Indicator />
              </NativeSelect.Root>
              <HStack gap="6">
                {[true, false].map((m) => (
                  <Checkbox.Root key={String(m)} defaultChecked={m}>
                    <Checkbox.HiddenInput />
                    <Checkbox.Control />
                    <Checkbox.Label>{m ? "Marcado" : "Desmarcado"}</Checkbox.Label>
                  </Checkbox.Root>
                ))}
              </HStack>
            </Stack>
          </Cartao>
          <Aviso>Falta escolher 2 itens.</Aviso>
          <Tabs.Root defaultValue="a">
            <Tabs.List>
              <Tabs.Trigger value="a">Aba atual</Tabs.Trigger>
              <Tabs.Trigger value="b">Outra aba</Tabs.Trigger>
            </Tabs.List>
          </Tabs.Root>
        </Stack>
      </Container>
    </>
  )
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <Provedor>
    <Exemplo />
  </Provedor>,
)
