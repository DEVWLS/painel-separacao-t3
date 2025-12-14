import * as XLSX from "xlsx";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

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
  const [dados, setDados] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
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

        const agrupado = filtrado.reduce((acc, row) => {
          if (!acc[row.nome]) {
            acc[row.nome] = { qtSeparado: row.qtSeparado };
          } else {
            acc[row.nome].qtSeparado += row.qtSeparado;
          }
          return acc;
        }, {});

        setDados(agrupado);
      } catch (e) {
        console.error("Erro ao carregar dados.xlsx:", e);
        setDados({});
      }
    };

    fetchData();
  }, []);

  const completarLista = (lista) =>
    lista.map((nome) => {
      const partes = nome.split(" ");
      const primeiroSegundo = partes.slice(0, 2).join(" "); // pega primeiro e segundo nome
      return {
        nomeCompleto: nome,
        primeiroNome: primeiroSegundo,
        qtSeparado: dados[nome]?.qtSeparado || 0,
      };
    });

  // Ordenar do maior para o menor
  const dadosCourier = completarLista(COURIER).sort(
    (a, b) => b.qtSeparado - a.qtSeparado
  );
  const dadosCofre = completarLista(COFRE).sort(
    (a, b) => b.qtSeparado - a.qtSeparado
  );

  // Soma total por setor
  const totalCourier = dadosCourier.reduce((acc, d) => acc + d.qtSeparado, 0);
  const totalCofre = dadosCofre.reduce((acc, d) => acc + d.qtSeparado, 0);

  // Dataset da meta
  const metaDataset = (labels) => ({
    type: "line",
    label: "Meta 700",
    data: labels.map(() => 700),
    borderColor: "red",
    borderWidth: 3,
    pointRadius: 0,
    borderDash: [6, 6],
  });

  // Dataset do total
  const totalDataset = (labels, total, color) => ({
    type: "line",
    label: `Total ${total}`,
    data: labels.map(() => total),
    borderColor: color,
    borderWidth: 2,
    pointRadius: 0,
    borderDash: [2, 2],
  });

  const chartCourier = {
    labels: dadosCourier.map((d) => d.primeiroNome),
    datasets: [
      {
        type: "bar",
        label: "Courier",
        data: dadosCourier.map((d) => d.qtSeparado),
        backgroundColor: "rgba(54, 162, 235, 0.8)",
        borderColor: "black",
        borderWidth: 1,
        barThickness: 40,
        categoryPercentage: 0.8,
      },
      metaDataset(dadosCourier.map((d) => d.primeiroNome)),
      totalDataset(dadosCourier.map((d) => d.primeiroNome), totalCourier, "blue"),
    ],
  };

  const chartCofre = {
    labels: dadosCofre.map((d) => d.primeiroNome),
    datasets: [
      {
        type: "bar",
        label: "Cofre",
        data: dadosCofre.map((d) => d.qtSeparado),
        backgroundColor: "rgba(255, 206, 86, 0.8)",
        borderColor: "black",
        borderWidth: 1,
        barThickness: 60,
        categoryPercentage: 1.0,
      },
      metaDataset(dadosCofre.map((d) => d.primeiroNome)),
      totalDataset(dadosCofre.map((d) => d.primeiroNome), totalCofre, "orange"),
    ],
  };

  const optionsBase = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" } },
    scales: {
      y: {
        beginAtZero: true,
        max: 2000,
      },
      x: {
        ticks: {
          font: {
            size: 9, // nomes menores
            weight: "bold",
          },
        },
      },
    },
  };

  return (
    <div>
      <div style={{ height: "250px", marginBottom: "30px" }}>
        <h2 style={{ color: "blue", textAlign: "center", fontSize: "28px" }}>
          Courier
        </h2>
        <Bar data={chartCourier} options={optionsBase} />
      </div>

      <div style={{ height: "350px", marginBottom: "30px" }}>
        <h2 style={{ color: "orange", textAlign: "center", fontSize: "28px" }}>
          Cofre
        </h2>
        <Bar data={chartCofre} options={optionsBase} />
      </div>
    </div>
  );
}

export default GraficoSetores;