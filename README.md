# Manual de Marca Senac

<div align="center">

![GitHub repo](https://img.shields.io/badge/GitHub-ManualmarcaSenac-181717?logo=github)
![Design Tokens](https://img.shields.io/badge/Type-Design%20Tokens-004A8D)
![JSON](https://img.shields.io/badge/Format-JSON-FF6B35)
![Figma Ready](https://img.shields.io/badge/Ready-Figma%20Friendly-00A3A3)

[![Repository](https://img.shields.io/badge/Repository-https%3A%2F%2Fgithub.com%2FGUIPETAV%2FManualmarcaSenac-000000?logo=github)](https://github.com/GUIPETAV/ManualmarcaSenac)

</div>

Repositório desenvolvido para uso didático e prático por alunos e instrutores do Senac, com a finalidade de facilitar o acesso aos tokens e diretrizes visuais da identidade institucional da marca.

Este material foi organizado para apoiar o ensino, a padronização visual e a aplicação correta dos elementos da marca em projetos digitais, materiais institucionais e atividades acadêmicas.

> Referência oficial da marca: [Manual da Marca Senac](https://dn.senac.br/imprensa/manual-da-marca/)

---

## Visão Geral

Este projeto reúne os principais elementos visuais da marca em arquivos estruturados, facilitando a aplicação consistente da identidade em:

- interfaces digitais
- protótipos
- campanhas e materiais institucionais
- bibliotecas de componentes
- sistemas de design
- atividades acadêmicas e projetos de alunos

A organização foi pensada para permitir reutilização, manutenção e escalabilidade em projetos que necessitam seguir a linguagem visual oficial do Senac.

---

## Público-Alvo

Este repositório é especialmente útil para:

- alunos do Senac
- instrutores e professores
- equipes de design e comunicação
- estudantes de tecnologia, comunicação e design
- projetos acadêmicos que precisam seguir a identidade visual institucional

---

## Estrutura do Repositório

| Arquivo | Descrição |
| --- | --- |
| `senac-figma-native-cores.json` | Paleta de cores oficiais da marca |
| `senac-figma-native-dimensoes.json` | Regras de tamanho, espaçamento e proporção |
| `senac-figma-native-tipografia.json` | Famílias tipográficas da identidade visual |
| `README.md` | Documentação do repositório |

---

## Objetivo

O objetivo deste repositório é padronizar os principais elementos visuais da marca Senac e disponibilizá-los em um formato facilmente reutilizável para uso educacional, acadêmico e profissional.

---

## Tokens Disponíveis

### 1. Cores

O arquivo `senac-figma-native-cores.json` contém a paleta oficial da marca, organizada em:

- `brand` — cores principais
- `apoio` — cores complementares
- `monocromatico` — tons neutros e de destaque

Exemplo:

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

Principais tokens de marca:

| Token | Valor |
| --- | --- |
| `brand.azul-senac` | `#004A8D` |
| `brand.laranja-senac` | `#F7941D` |
| `brand.laranja-claro` | `#FDC180` |
| `apoio.01-azul-marinho` | `#181C49` |
| `apoio.15-vermelho-coral` | `#FC4629` |

### 2. Dimensões

O arquivo `senac-figma-native-dimensoes.json` define valores de:

- tamanho mínimo
- espaçamento
- proporção
- área de contorno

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

Valores relevantes:

| Token | Valor |
| --- | --- |
| `min-size.print-vertical-mm` | `18` |
| `min-size.print-isolado-mm` | `16` |
| `min-size.digital-vertical-px` | `51` |
| `min-size.digital-isolado-px` | `48` |
| `clear-space.module-x-multiplier` | `2` |

### 3. Tipografia

O arquivo `senac-figma-native-tipografia.json` reúne as famílias tipográficas oficiais da marca.

Exemplo:

```json
{
  "institucional-impresso": {
    "$type": "fontFamily",
    "$value": "Helvetica Neue LT Pro"
  }
}
```

Famílias tipográficas:

| Token | Valor |
| --- | --- |
| `institucional-impresso` | `Helvetica Neue LT Pro` |
| `institucional-sinalizacao` | `Helvetica Neue LT Pro Condensed` |
| `digital-verdana` | `Verdana` |
| `digital-arial` | `Arial` |
| `titulos-institucionais` | `Comercio Sans` |
| `logotipo` | `Gotham` |

---

## Como Usar

### Importação em ferramentas de design

Se você estiver trabalhando com Figma, Tokens Studio ou outra ferramenta que suporte tokens em JSON:

1. Abra o projeto desejado.
2. Importe o arquivo JSON correspondente.
3. Verifique se os tokens foram interpretados corretamente.
4. Aplique os valores em estilos, componentes e layouts.

### Aplicação prática

Esses valores podem ser utilizados em:

- fundos e superfícies
- textos e títulos
- botões e CTAs
- cards e módulos
- materiais institucionais
- interfaces responsivas
- atividades propostas em sala de aula

---

## Boas Práticas

- Prefira sempre os tokens oficiais antes de criar variações improvisadas.
- Mantenha os espaçamentos e proporções conforme os valores definidos.
- Use a tipografia apropriada ao contexto e ao objetivo visual.
- Preserve a legibilidade e a hierarquia visual da marca.
- Evite aplicar cores fora do sistema sem justificativa funcional ou institucional.
- Em aulas e projetos acadêmicos, utilize os padrões da marca para reforçar o aprendizado da identidade visual institucional.

---

## Observações

Este repositório não é uma aplicação executável em front-end ou back-end. Ele funciona como base documental e de design tokens, voltada para consistência visual e organização da identidade da marca Senac.

A referência oficial da marca pode ser consultada em: [Manual da Marca Senac](https://dn.senac.br/imprensa/manual-da-marca/)

---

## Contribuição

Contribuições são bem-vindas para:

- ampliar a paleta de tokens
- documentar novas regras de uso
- ajustar definições visuais
- incluir novos elementos da marca
- melhorar a estrutura de organização do repositório

Este repositório também pode ser usado como base para apresentações, exercícios e projetos de alunos em contextos de ensino.

---

## Uso Institucional e Didático

Este material foi organizado para orientar e facilitar o uso da identidade visual do Senac em contextos de design, comunicação e ensino. Antes de aplicar os ativos em materiais externos ou institucionais, verifique as diretrizes vigentes da organização.

Para uso em sala de aula, o repositório pode servir como referência para:

- apresentação da identidade visual
- exercícios de design
- projetos de interface
- estudos de marca
- práticas de padronização visual

---

## Resumo

| Categoria | Função |
| --- | --- |
| Cores | Identidade visual da marca |
| Dimensões | Padronização de espaçamento e proporção |
| Tipografia | Fontes e estilos oficiais |
| Objetivo | Garantir consistência visual e profissionalismo |
| Uso | Didático, acadêmico e institucional |

---

## Repositório

- GitHub: https://github.com/GUIPETAV/ManualmarcaSenac
- Fonte oficial: https://dn.senac.br/imprensa/manual-da-marca/

---

<div align="center">

Made with care for consistent brand usage.

</div>
