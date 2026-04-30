"use client"
import React from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export default function BuildingsChart({ data }) {
  const labels = (data || []).map((b) => b.name || b.label)
  const values = (data || []).map((b) => b.power || b.value || 0)

  const chartData = {
    labels,
    datasets: [
        {
            label: 'Total Power (kWh)',
            data: values,
            backgroundColor: '#378ADD',
            borderRadius: 6,
            barThickness: 32,
        }
    ]
  }

  const options = { responsive: true, maintainAspectRatio: false }

  return (
    <div style={{height:220}}>
      <Bar data={chartData} options={options} />
    </div>
  )
}
