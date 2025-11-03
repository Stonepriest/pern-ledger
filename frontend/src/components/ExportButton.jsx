import React from 'react'
import api from '../services/api'

export default function ExportButton(){
  const onExport = async () => {
    try {
      const res = await api.get('/export/excel', { responseType: 'blob' })
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const a = document.createElement('a')
      a.href = url
      a.download = 'ledger.xlsx'
      document.body.appendChild(a)
      a.click()
      a.remove()
    } catch (err) {
      console.error(err)
      alert('Export failed')
    }
  }

  return (
    <button onClick={onExport} className="px-4 py-2 bg-blue-600 text-white rounded">Export Excel</button>
  )
}