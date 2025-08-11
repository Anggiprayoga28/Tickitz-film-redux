import { useEffect, useRef, useState } from 'react';
import {
  Chart as ChartJS,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
  Legend
);

function generateDummyData() {
  return Array.from({ length: 12 }, () =>
    Math.floor(Math.random() * 400) + 200
  );
}

// Dataset penjualan film
const salesData = {
  'Avenger: End Game': generateDummyData(),
  'Kenangan di Ruang Tamu': generateDummyData(),
  'Udin & Idin': generateDummyData(),
  'Gayung Si Saksi Bisu': generateDummyData(),
};

// Dataset penjualan tiket berdasarkan genre
const ticketSalesData = {
  Action: generateDummyData(),
  Thrill: generateDummyData(),
  Gore: generateDummyData(),
  Fantasy: generateDummyData(),
  Cartoon: generateDummyData(),
  Adventure: generateDummyData(),
};

// Komponen Chart Reusable
export const SalesChart = ({ id, dataValues, title }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext('2d');

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new ChartJS(ctx, {
      type: 'line',
      data: {
        labels: [
          'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
          'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
        ],
        datasets: [
          {
            label: 'Pendapatan',
            data: dataValues,
            fill: true,
            borderColor: '#0066ff',
            backgroundColor: (context) => {
              const { ctx, chartArea } = context.chart;
              if (!chartArea) return null;
              const gradient = ctx.createLinearGradient(
                0,
                chartArea.top,
                0,
                chartArea.bottom
              );
              gradient.addColorStop(0, 'rgba(0, 102, 255, 0.4)');
              gradient.addColorStop(1, 'rgba(0, 102, 255, 0)');
              return gradient;
            },
            tension: 0.6,
            pointBackgroundColor: '#0066ff',
            pointBorderColor: '#ffffff',
            pointRadius: (ctx) => (ctx.hovered ? 6 : 0),
            pointHoverRadius: 10,
          },
        ],
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (value) => $${value},
            },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (context) => $${context.parsed.y},
            },
          },
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [dataValues]);

  return (
    <>
      <h2 className="mt-14 font-bold">{title}</h2>
      <canvas id={id} ref={chartRef} className="mt-4"></canvas>
    </>
  );
};

// Form Filter untuk Sales Chart
const FilterForm = ({ title, options1, options2, dataset, labelFormatter }) => {
  const [firstSelect, setFirstSelect] = useState(options1[0]);
  const [secondSelect, setSecondSelect] = useState(options2 ? options2[0] : '');
  const [chartData, setChartData] = useState(dataset[options1[0]]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setChartData(dataset[firstSelect]);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white w-full p-8 rounded-xl"
    >
      <h1 className="font-bold mb-4 text-3xl">{title}</h1>
      <select
        value={firstSelect}
        onChange={(e) => setFirstSelect(e.target.value)}
        className="py-4 px-4 w-full bg-blue-900/10 rounded-md my-2 md:w-[20vw] md:mr-4 md:px-8"
      >
        {options1.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>

      {options2 && (
        <select
          value={secondSelect}
          onChange={(e) => setSecondSelect(e.target.value)}
          className="py-4 px-4 w-full bg-blue-900/10 rounded-md my-2 md:w-[20vw] md:mr-4 md:px-8"
        >
          {options2.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      )}

      <button
        type="submit"
        className="bg-blue-600 p-4 px-8 mt-4 rounded-md w-full text-white md:w-[20vw] md:mr-4 md:px-8"
      >
        Filter
      </button>

      <SalesChart
        id={title.replace(/\s+/g, '')}
        dataValues={chartData}
        title={labelFormatter(firstSelect, secondSelect)}
      />
    </form>
  );
};

const AdminDashboard = () => {
  return (
    <main className="bg-gray-100 h-full p-[5vw] flex flex-col gap-[5vw] md:px-[8vw]">
      <FilterForm
        title="Sales Chart"
        options1={Object.keys(salesData)}
        options2={['Week 1', 'Week 2', 'Week 3']}
        dataset={salesData}
        labelFormatter={(movie) => movie}
      />

      <FilterForm
        title="Ticket Sales Chart"
        options1={Object.keys(ticketSalesData)}
        options2={['Aceh Utara', 'Bogor', 'Bontang', 'Purwokerto']}
        dataset={ticketSalesData}
        labelFormatter={(genre, city) => ${genre}, ${city}}
      />

    </main>
  );
};

export default AdminDashboard;