const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();

function readJson(fileName) {
  const filePath = path.join(rootDir, fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function getHex(entry) {
  if (!entry || !entry.$value) return '#000000';
  if (entry.$value.hex) return entry.$value.hex;
  return '#000000';
}

function getNumber(entry) {
  if (!entry || entry.$value === undefined) return 0;
  return Number(entry.$value);
}

function getFont(entry) {
  if (!entry || !entry.$value) return 'Arial';
  return entry.$value;
}

const colors = readJson('senac-figma-native-cores.json');
const spacing = readJson('senac-figma-native-dimensoes.json');
const typography = readJson('senac-figma-native-tipografia.json');

const theme = {
  brand: {
    azul: getHex(colors.brand['azul-senac']),
    laranja: getHex(colors.brand['laranja-senac']),
    laranjaClaro: getHex(colors.brand['laranja-claro'])
  },
  apoio: {
    azulMarinho: getHex(colors.apoio['01-azul-marinho']),
    vermelhoCoral: getHex(colors.apoio['15-vermelho-coral'])
  },
  monocromatico: {
    prata: getHex(colors.monocromatico.prata),
    dourado: getHex(colors.monocromatico.dourado)
  },
  spacing: {
    minDigitalVerticalPx: getNumber(spacing['min-size']['digital-vertical-px']),
    minDigitalIsoladoPx: getNumber(spacing['min-size']['digital-isolado-px']),
    clearSpaceMultiplier: getNumber(spacing['clear-space']['module-x-multiplier']),
    contornoMaxMm: getNumber(spacing['min-size']['contorno-max-mm']),
    contornoMinMm: getNumber(spacing['min-size']['contorno-min-mm'])
  },
  typography: {
    institucional: getFont(typography['institucional-impresso']),
    digital: getFont(typography['digital-verdana'])
  }
};

const cssOutput = `:root {
  --senac-brand-azul: ${theme.brand.azul};
  --senac-brand-laranja: ${theme.brand.laranja};
  --senac-brand-laranja-claro: ${theme.brand.laranjaClaro};

  --senac-apoio-azul-marinho: ${theme.apoio.azulMarinho};
  --senac-apoio-vermelho-coral: ${theme.apoio.vermelhoCoral};

  --senac-space-min-digital-vertical-px: ${theme.spacing.minDigitalVerticalPx};
  --senac-space-min-digital-isolado-px: ${theme.spacing.minDigitalIsoladoPx};
  --senac-space-clear-space-multiplier: ${theme.spacing.clearSpaceMultiplier};

  --senac-font-institucional: "${theme.typography.institucional}", Arial, sans-serif;
  --senac-font-digital: "${theme.typography.digital}", sans-serif;
}
`;

const tsOutput = `export const senacTheme = ${JSON.stringify(theme, null, 2)} as const;
`;

const jsonOutput = JSON.stringify(theme, null, 2);

const generatedDir = path.join(rootDir, 'generated');
fs.mkdirSync(generatedDir, { recursive: true });

fs.writeFileSync(path.join(generatedDir, 'theme.css'), cssOutput);
fs.writeFileSync(path.join(generatedDir, 'theme.ts'), tsOutput);
fs.writeFileSync(path.join(generatedDir, 'theme.json'), jsonOutput);

console.log('Tema Senac gerado com sucesso em ./generated');
