# Manual de Marca Senac

Este repositório reúne os tokens de marca do Senac em formato JSON para uso em ferramentas de design, prototipagem e sistemas de design.

Ele centraliza as principais definições visuais da identidade institucional, incluindo:

- Cores da marca e apoio
- Dimensões e espaçamento
- Tipografia

A estrutura foi pensada para facilitar a reutilização em projetos de interface, documentação visual e padronização de componentes.

## Estrutura do repositório

- `senac-figma-native-cores.json` — paleta de cores da marca
- `senac-figma-native-dimensoes.json` — regras de tamanho e espaçamento
- `senac-figma-native-tipografia.json` — famílias tipográficas
- `README.md` — documentação do repositório

## Como usar

### 1. Entendendo os arquivos JSON

Os arquivos são estruturados em formato de tokens, seguindo uma organização fácil de importar em ferramentas como Figma, Tokens Studio ou outros sistemas de design.

Exemplo de estrutura de cores:

```json
{
  "brand": {
    "azul-senac": {
      "$type": "color",
      "$value": {
        "colorSpace": "srgb",
        "components": [0.0, 0.290196, 0.552941],
        "alpha": 1,
        "hex": "#004A8D"
      }
    }
  }
}
```

Esse token representa a cor principal da marca, com o valor hex `#004A8D`.

### 2. Cores

O arquivo `senac-figma-native-cores.json` contém:

- cores da marca (`brand`)
- cores de apoio (`apoio`)
- paleta monocromática (`monocromatico`)

Essas cores podem ser usadas para:

- fundos
- botões
- textos
- destaques visuais
- gráficos e materiais institucionais

Exemplos de tokens:

- `brand.azul-senac`
- `brand.laranja-senac`
- `apoio.01-azul-marinho`
- `apoio.15-vermelho-coral`

### 3. Dimensões

O arquivo `senac-figma-native-dimensoes.json` define valores usados para:

- tamanhos mínimos
- espaçamento
- proporções
- áreas de contorno

Exemplo:

```json
{
  "min-size": {
    "digital-vertical-px": {
      "$type": "number",
      "$value": 51
    }
  }
}
```

Esses valores ajudam a manter consistência visual e acessibilidade em layouts digitais e impressos.

### 4. Tipografia

O arquivo `senac-figma-native-tipografia.json` mantém as famílias tipográficas definidas pela marca.

Exemplos:

- `institucional-impresso`: "Helvetica Neue LT Pro"
- `digital-verdana`: "Verdana"
- `logotipo`: "Gotham"

Esses tokens podem ser aplicados em:

- títulos institucionais
- textos digitais
- sinalização
- identidade visual

## Como importar no Figma

Se você estiver utilizando o Figma com Tokens Studio ou outro plugin compatível:

1. Abra o projeto no Figma.
2. Importe o arquivo JSON correspondente.
3. Verifique se os tokens foram reconhecidos como `color`, `fontFamily` ou `number`.
4. Aplique os tokens nos componentes, estilos e layouts.

## Regras de uso

Para manter a identidade visual consistente, siga estas diretrizes:

- use as cores oficiais antes de criar variações improvisadas
- mantenha o espaçamento conforme os tokens definidos
- prefira fontes da família institucional e digital da marca
- use a paleta de apoio com moderação para manter a hierarquia visual

## Quando usar este repositório

Este repositório é útil quando você precisa:

- padronizar visualmente materiais do Senac
- usar a identidade visual em interfaces digitais
- criar componentes com a paleta oficial
- manter consistência entre design e desenvolvimento

## Observações

Este projeto não é uma aplicação executável em browser ou backend. Ele funciona como base de design tokens para uso em produtos, layouts e materiais gráficos.

## Contribuição

Se quiser evoluir esse repositório, você pode:

- adicionar novos tokens
- ajustar valores existentes
- documentar novas regras de uso
- incluir outros recursos visuais da marca

## Licença

Este repositório foi organizado para uso de documentação e padronização visual da marca Senac. Verifique a política institucional antes de aplicar os ativos em materiais públicos ou institucionais.

## Resumo rápido

- `cores` = identidade visual
- `dimensões` = espaçamento e proporção
- `tipografia` = famílias tipográficas
- objetivo = padronizar a marca em projetos digitais e impressos

Se quiser, o próximo passo pode ser criar uma versão com exemplos de uso em HTML, CSS, React ou Figma.
