import * as XLSX from "xlsx";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// Lista fixa de nomes permitidos
const NOMES_FIXOS = [
  "ALZENI DE LUNA ARAUJO",
  "JACKSON VIANA SANTOS",
  "RAFAEL PAVAN",
  "RUAN SOUZA MENDES",
  "ARTHUR HENRIQUE CASTRO DOS SAN",
  "JOELSON NUNES BORGES",
  "RAFAEL MARTINS TEODORO",
  "SANDRA MARTINS VIEIRA",
  "STHEFANY FERNANDA RODRIGUES",
  "FABIANA OLIVIERA DA SILVA",
  "TAINAN CIPRIANO DA SILVA",
  "LARISSA SOUZA CAVALCANTE",
  "ROBERTA NASCIMENTO RULLO DA SILVA",
  "DENISVAN MARCOLINO",
  "JAMES CALEBE NUNES",
  "WILLIAM DE MORAES SANTOS",
  "Bruno Patríota de Sousa",
  "MATHEUS GILO LIMA DOS SANTOS",
  "ALISSON DA PAIXAO SILVA",
  "JONCLEITON DOS SANTOS LIMA",
  "RICARDO RODRIGUES DE SOUSA",
  "HENRIQUE TADEU WENDT DA CRUZ",
  "JOSE COELHO GOMES",
  "KEVIN CLAYTON LEITE SILVA DE OLIVEIRA",
  "JESSE RIBEIRO DA SILVA",
  "JUAN GUIMARAES DA SILVA",
  "LEONARDO JUNIOR CAMPOS MANJELA",
  "WELLINGTON APARECIDO LEME DA SILVA",
];

function GraficoPlanilha() {
  const [dados, setDados] = useState([]);
  const [filtroModalidade, setFiltroModalidade] = useState("");
  const [filtroTurno, setFiltroTurno] = useState("");
  const [filtroNomes, setFiltroNomes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/dados.xlsx");
      const arrayBuffer = await response.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet);

      const filtrado = json.map((row) => ({
        modalidade: row.MODALIDADE,
        nome: row.NOME,
        turno: row.TURNO,
        qtSeparado: Number(row["QT SEPARADO"]) || 0,
      }));

      setDados(filtrado);
    };

    fetchData();
  }, []);

  // aplicar filtros
  const dadosFiltrados = dados.filter((row) => {
    const condModalidade = filtroModalidade ? row.modalidade === filtroModalidade : true;
    const condTurno = filtroTurno ? row.turno === filtroTurno : true;
    const condNome =
      filtroNomes.length > 0 ? filtroNomes.includes(row.nome) : NOMES_FIXOS.includes(row.nome);
    return condModalidade && condTurno && condNome;
  });

  // AGRUPAR por nome e somar QT SEPARADO
  const agrupado = dadosFiltrados.reduce((acc, row) => {
    if (!acc[row.nome]) {
      acc[row.nome] = { ...row };
    } else {
      acc[row.nome].qtSeparado += row.qtSeparado;
    }
    return acc;
  }, {});

  const dadosUnificados = Object.values(agrupado);

  const labels = dadosUnificados.map((row) => row.nome);
  const valores = dadosUnificados.map((row) => row.qtSeparado);

  const chartData = {
    labels,
    datasets: [
      {
        label: "QT SEPARADO (Total por Nome)",
        data: valores,
        backgroundColor: "rgba(75,192,192,0.6)",
        borderColor: "black",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Top do Mês (Planilha com Filtros)" },
    },
  };

  return (
    <div>
      {/* Filtros */}
      <div style={{ marginBottom: "20px" }}>
        <label>
          Modalidade:
          <select value={filtroModalidade} onChange={(e) => setFiltroModalidade(e.target.value)}>
            <option value="">Todas</option>
            {[...new Set(dados.map((d) => d.modalidade))].map((mod) => (
              <option key={mod} value={mod}>{mod}</option>
            ))}
          </select>
        </label>

        <label style={{ marginLeft: "20px" }}>
          Turno:
          <select value={filtroTurno} onChange={(e) => setFiltroTurno(e.target.value)}>
            <option value="">Todos</option>
            {[...new Set(dados.map((d) => d.turno))].map((turno) => (
              <option key={turno} value={turno}>{turno}</option>
            ))}
          </select>
        </label>

        <label style={{ marginLeft: "20px" }}>
          Nomes:
          <select
            multiple
            value={filtroNomes}
            onChange={(e) =>
              setFiltroNomes(Array.from(e.target.selectedOptions, (opt) => opt.value))
            }
          >
            {NOMES_FIXOS.map((nome) => (
              <option key={nome} value={nome}>{nome}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Gráfico */}
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default GraficoPlanilha;