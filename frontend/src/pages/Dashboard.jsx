import React, { useEffect, useState } from 'react'
import api from '../services/api'
import ChartPanel from '../components/ChartPanel'
import LedgerTable from '../components/LedgerTable'
import ExportButton from '../components/ExportButton'

export default function Dashboard(){
  const [entries, setEntries] = useState([])

  useEffect(()=>{
    (async ()=>{
      try {
        const res = await api.get('/transactions/entries');
        setEntries(res.data);
      } catch (err){
        console.error(err);
      }
    })()
  },[])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <ChartPanel entries={entries} />
        <LedgerTable entries={entries} />
      </div>
      <aside>
        <ExportButton />
      </aside>
    </div>
  )
}