import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-4 bg-white shadow">
        <div className="container mx-auto flex justify-between">
          <h1 className="text-xl font-semibold">PERN Ledger</h1>
          <nav>
            <Link to="/" className="mr-4">Dashboard</Link>
            <Link to="/login">Login</Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-4">
        <Outlet />
      </main>
    </div>
  )
}