import React from 'react'

export default function LedgerTable({ entries }){
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-medium mb-2">Ledger</h3>
      <table className="w-full text-sm">
        <thead><tr><th>Date</th><th>Account</th><th>Amount</th></tr></thead>
        <tbody>
          {entries.map(e=>(
            <tr key={e.id}><td>{new Date(e.created_at).toLocaleString()}</td><td>{e.account_id}</td><td>{e.amount}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}