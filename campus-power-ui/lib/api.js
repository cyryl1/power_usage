const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

async function safeJson(res) {
  try {
    return await res.json()
  } catch (e) {
    return null
  }
}

export async function getBuildings() {
  const res = await fetch(`${BASE}/buildings`)
  if (!res.ok) return []
  return safeJson(res) || []
}

export async function getDevices() {
  const res = await fetch(`${BASE}/devices`)
  if (!res.ok) return []
  return safeJson(res) || []
}

export async function getTrend() {
  const res = await fetch(`${BASE}/trend`)
  if (!res.ok) return []
  return safeJson(res) || []
}
