import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement
);

export default function Charts() {
  const [usageData, setUsageData] = useState([60, 65, 70, 75, 80, 82]);

  useEffect(() => {
    const interval = setInterval(() => {
      setUsageData((prev) => {
        const next = prev[prev.length - 1] + Math.floor(Math.random() * 3);

        // max 95% stop (realistic)
        const safeValue = next > 95 ? 95 : next;

        return [...prev.slice(1), safeValue];
      });
    }, 2000); // every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const data = {
    labels: ["10:00", "10:05", "10:10", "10:15", "10:20", "Now"],
    datasets: [
      {
        label: "Live Usage %",
        data: usageData,
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56,189,248,0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    animation: {
      duration: 800,
      easing: "easeInOutQuart",
    },
    scales: {
      y: {
        min: 0,
        max: 100,
      },
    },
  };

  return <Line data={data} options={options} />;
}
