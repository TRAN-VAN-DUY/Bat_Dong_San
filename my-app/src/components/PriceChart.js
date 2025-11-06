import React, { useRef, useEffect, useMemo } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function PriceChart({ labels = [], values = [] }) {
  const chartRef = useRef(null);

  const data = useMemo(() => ({
    labels,
    datasets: [
      {
        data: values,
        borderColor: "#bfa8ff",
        borderWidth: 2,
        tension: 0.4, // smooth curve
        pointRadius: 0,
        fill: true,
        // backgroundColor replaced with gradient in useEffect
        backgroundColor: "rgba(124,92,255,0.12)",
      },
    ],
  }), [labels, values]);

  const options = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(6,10,30,0.95)",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 10,
        cornerRadius: 6,
      },
    },
    scales: {
      x: {
        ticks: { color: "rgba(255,255,255,0.7)" },
        grid: { display: false },
      },
      y: {
        ticks: { color: "rgba(255,255,255,0.7)" },
        grid: { color: "rgba(255,255,255,0.03)" },
      },
    },
  }), []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    const ctx = chart.ctx;
    // create vertical gradient
    const grad = ctx.createLinearGradient(0, 0, 0, chart.height);
    grad.addColorStop(0, "rgba(124,92,255,0.68)");
    grad.addColorStop(0.35, "rgba(124,92,255,0.22)");
    grad.addColorStop(1, "rgba(124,92,255,0.03)");
    chart.data.datasets[0].backgroundColor = grad;
    chart.update();
  }, [data]);

  return (
    <div style={{ height: 220 /* điều chỉnh cao/ thấp */ }}>
      <Line ref={chartRef} data={data} options={options} />
    </div>
  );
}