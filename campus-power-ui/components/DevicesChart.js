"use client";
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ['#378ADD', '#1D9E75', '#EF9F27', '#D4537E', '#7F77DD'];

export default function DevicesChart({ data }) {
  const rows = Array.isArray(data) ? data : [];
  const labels = rows.map((r) => r.device_type);
  const values = rows.map((r) => Number(r.total_power) || 0);

  const chartData = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: labels.map((_, i) => COLORS[i % COLORS.length]),
      borderWidth: 0,
    }]
  };

  return (
    <section style={{ border: '0.5px solid #e5e5e5', borderRadius: 12, padding: 16, background: '#fff' }}>
      <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Device type breakdown</div>
      <div style={{ height: 280 }}>
        <Pie data={chartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
      </div>
    </section>
  );
}