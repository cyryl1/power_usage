// export default function StatCard({ building }) {
//   if (!building) return <div className="stat">No data</div>
//   const name = building.name || building.label || 'Unknown'
//   const value = building.power || building.value || 0
//   return (
//     <div className="stat">
//       <div style={{fontSize:12,color:'#64748b'}}>Building</div>
//       <div style={{fontSize:20,fontWeight:700}}>{name}</div>
//       <div style={{fontSize:28,color:'#0f172a'}}>{value}</div>
//     </div>
//   )
// }
export default function StatCard({ label, value, sub }) {
  return (
    <div style={{ background: '#fff', border: '0.5px solid #e5e5e5', borderRadius: 12, padding: '16px 20px' }}>
      <div style={{ fontSize: 12, color: '#888', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 600, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: '#888', marginTop: 6 }}>{sub}</div>}
    </div>
  );
}