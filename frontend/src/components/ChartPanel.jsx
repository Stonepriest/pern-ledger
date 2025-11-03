import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function ChartPanel({ entries }){
  const map = {}
  entries.forEach(e => {
    const d = new Date(e.created_at).toISOString().slice(0,10)
    map[d] = (map[d] || 0) + Number(e.amount)
  })
  const data = Object.keys(map).sort().map(k => ({ date: k, amount: map[k] }))

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3 className="font-medium mb-2">Activity</h3>
      <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}