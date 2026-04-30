"use client"
import React from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function TrendChart({ data }) {
  // expect data like [{date:'2026-04-01',value:123}, ...]
  const labels = (data || []).map((d) => d.date)
  const values = (data || []).map((d) => d.value || d.kwh || 0)

  const chartData = {
    labels,
    datasets: [
        {
            label: 'Daily Usage (kWh)',
            data: values,
            tension: 0.35,
            pointRadius: 3,
            borderColor: '#1D9E75',
            backgroundColor: 'rgba(29,158,117,0.08)',
            fill: true,
            pointBackgroundColor: '#1D9E75',
        }
    ]
  }

  const options = { responsive: true, maintainAspectRatio: false }

  return (
    <div style={{height:300}}>
      <Line data={chartData} options={options} />
    </div>
  )
}
