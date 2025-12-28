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

export default function BillingChart() {
  const [dataPoints, setDataPoints] = useState([1800, 2000, 2200, 2430]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDataPoints((prev) => {
        const next =
          prev[prev.length - 1] + Math.floor(Math.random() * 120);
        return [...prev.slice(1), next];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const data = {
    labels: ["Jan", "Feb", "Mar", "Now"],
    datasets: [
      {
        label: "Live Billing ($)",
        data: dataPoints,
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56,189,248,0.25)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return <Line data={data} />;
}
