import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function OrdersByDateChart({ data }) {
  if (!data || data.length === 0) return <p>No data for selected range.</p>;

  const labels = data.map((d) => d.date);
  const orderCounts = data.map((d) => d.order_count);
  const revenues = data.map((d) => d.revenue);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Orders',
        data: orderCounts,
        yAxisID: 'y1'
      },
      {
        label: 'Revenue',
        data: revenues,
        yAxisID: 'y2'
      }
    ]
  };

  const options = {
    responsive: true,
    scales: {
      y1: {
        type: 'linear',
        position: 'left'
      },
      y2: {
        type: 'linear',
        position: 'right'
      }
    }
  };

  return (
    <div style={{ marginTop: 20 }}>
      <Line data={chartData} options={options} />
    </div>
  );
}
