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

// listas fixas de nomes por setor
const COURIER = [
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

const COFRE = [
  "ALZENI DE LUNA ARAUJO",
  "JACKSON VIANA SANTOS",
  "RAFAEL PAVAN",
  "RUAN SOUZA MENDES",
  "ARTHUR HENRIQUE CASTRO DOS SAN",
  "JOELSON NUNES BORGES",
  "RAFAEL MARTINS TEODORO",
  "SANDRA MARTINS VIEIRA",
  "STHEFANY FERNANDA RODRIGUES",
];

function GraficoSetores() {
  const [dados, setDados] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/dados.xlsx");
      const arrayBuffer = await response.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet);

      const filtrado = json.map((row) => ({
        nome: row.NOME,
        qtSeparado: Number(row["QT SEPARADO"]) || 0,
      }));

      setDados(filtrado);
    };

    fetchData();
  }, []);

  // função para agrupar por nome e somar QT SEPARADO
  const agruparPorNomes = (listaNomes) => {
    const filtrados = dados.filter((row) => listaNomes.includes(row.nome));
    const agrupado = filtrados.reduce((acc, row) => {
      if (!acc[row.nome]) {
        acc[row.nome] = { ...row };
      } else {
        acc[row.nome].qtSeparado += row.qtSeparado;
      }
      return acc;
    }, {});
    return Object.values(agrupado);
  };

  const dadosCourier = agruparPorNomes(COURIER);
  const dadosCofre = agruparPorNomes(COFRE);

  const chartCourier = {
    labels: dadosCourier.map((d) => d.nome),
    datasets: [
      {
        label: "QT SEPARADO - Courier",
        data: dadosCourier.map((d) => d.qtSeparado),
        backgroundColor: "rgba(54, 162, 235, 0.6)",
        borderColor: "black",
        borderWidth: 1,
      },
    ],
  };

  const chartCofre = {
    labels: dadosCofre.map((d) => d.nome),
    datasets: [
      {
        label: "QT SEPARADO - Cofre",
        data: dadosCofre.map((d) => d.qtSeparado),
        backgroundColor: "rgba(255, 99, 132, 0.6)",
        borderColor: "black",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
    },
  };

  return (
    <div>
      <h2>Setor Courier</h2>
      <Bar data={chartCourier} options={options} />

      <h2 style={{ marginTop: "40px" }}>Setor Cofre</h2>
      <Bar data={chartCofre} options={options} />
    </div>
  );
}

export default GraficoSetores;