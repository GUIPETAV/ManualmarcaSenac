# Tema gerado para front-end e back-end

Este diretório contém saídas prontas para uso da identidade visual Senac.

## Arquivos

- `theme.css`: variáveis CSS para uso em interfaces web
- `theme.ts`: objeto em TypeScript para consumo no front-end
- `theme.json`: payload JSON para APIs e integrações

## Como gerar novamente

```bash
npm run build:theme
```

## Exemplo de consumo

### CSS

```css
.button {
  background: var(--senac-brand-azul);
  color: white;
  font-family: var(--senac-font-institucional);
}
```

### TypeScript

```ts
import { senacTheme } from './theme';

console.log(senacTheme.brand.azul);
```

### JSON

```json
{
  "brand": {
    "azul": "#004A8D"
  }
}
```
