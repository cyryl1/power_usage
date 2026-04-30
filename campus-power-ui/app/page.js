import StatCard from '../components/StatCard'
import BuildingsChart from '../components/BuildingsChart'
import DevicesChart from '../components/DevicesChart'
import TrendChart from '../components/TrendChart'
import { getBuildings, getDevices, getTrend } from '../lib/api'

export default async function Page() {
  const [buildings, devices, trend] = await Promise.all([
    getBuildings(),
    getDevices(),
    getTrend(),
  ])

  const topBuilding = Array.isArray(buildings) ? buildings[0] : null;

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <header>
        <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>Campus Power Dashboard</h1>
        <p style={{ fontSize: 13, color: '#888' }}>Real-time energy consumption across buildings</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
        <StatCard label="Top Consumer" value={topBuilding?.building ?? '—'} sub={topBuilding ? `${topBuilding.total_power} kWh` : ''} />
        <StatCard label="Total Buildings" value={Array.isArray(buildings) ? buildings.length : '—'} />
        <StatCard label="Device Types" value={Array.isArray(devices) ? devices.length : '—'} />
        <StatCard label="Days Tracked" value={Array.isArray(trend) ? trend.length : '—'} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))', gap: 16 }}>
        <BuildingsChart data={buildings} />
        <DevicesChart data={devices} />
      </div>

      <TrendChart data={trend} />
    </div>
  );
}