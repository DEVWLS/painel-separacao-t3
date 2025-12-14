**Visão Geral**
- **Tipo de projeto:** SPA React (Create React App) localizado no diretório `painel-producao`.
- **Objetivo:** painel estático com gráficos e cards de colaboradores; dados atualmente hardcoded em componentes.

**Arquitetura & Padrões**
- **Single-page app:** entrada em `painel-producao/src/index.js` → `App.js` monta componentes principais.
- **Componentes:** componentes pequenos e funcionais em `painel-producao/src/` (ex.: `App.js`, `CardColaborador.js`, `GraficoTopMes.js`).
- **Estilos:** mistura de `index.css`/`App.css` e estilos inline nos componentes; prefira manter o estilo existente (inline para cards simples).
- **Charts:** usa `chart.js` v4 + `react-chartjs-2`. `GraficoTopMes.js` registra explicitamente módulos com `ChartJS.register(...)` — necessário ao modificar gráficos.

**Fluxo de Dados**
- Dados do exemplo estão definidos localmente em `App.js` e `GraficoTopMes.js` (arrays de labels e datasets). Para integrar dados reais, substituir as constantes por props ou hooks que busquem uma API externa.

**Scripts principais (executar no diretório painel-producao)**
- `npm start` : roda em modo desenvolvimento (localhost:3000).
- `npm run build` : cria build de produção em `build/`.
- `npm test` : executa testes com `react-scripts test`.

**Guidance específico para agentes**
- Ao alterar gráficos, mantenha a chamada a `ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)` em `GraficoTopMes.js` ou registros equivalentes.
- Para adicionar um novo colaborador, edite `App.js` onde os `CardColaborador` são instanciados. Exemplo:

```js
// painel-producao/src/App.js (exemplo de adição)
<CardColaborador nome="Novo" pecas={300} visitas={5} />
```

- Para alterar dados do gráfico, atualize o objeto `dados` em `GraficoTopMes.js` ou passe `data` por props desde `App.js`.

**Conveniências do repositório**
- Dependências principais estão em `painel-producao/package.json` (React 19, react-scripts, chart.js, react-chartjs-2).
- Há um `package.json` mínimo na raiz — a aplicação real fica em `painel-producao`.

**Coisas que o agente não deve assumir**
- Não há backend exposto neste repositório; não invente endpoints — pergunte antes de criar integrações.
- Não executar `eject` em `react-scripts` sem confirmação humana.

**Exemplos rápidos de tarefas**
- Atualizar texto do título: editar `painel-producao/src/App.js` linha que contém `<h1>Painel de Produção</h1>`.
- Ajustar cores do gráfico: editar `backgroundColor`/`borderColor` no dataset em `painel-producao/src/GraficoTopMes.js`.

**Onde procurar para entender mais**
- Comportamento visual e layout: `painel-producao/src/App.js` e `painel-producao/src/index.css`.
- Componentes de UI: `painel-producao/src/*.js`.
- Scripts e dependências: `painel-producao/package.json`.

Se algo aqui estiver incompleto ou se você quiser que eu adicione exemplos de código adicionais (por exemplo: conversão para dados reais via `fetch`/`axios`), diga e eu ajusto.
