import React, { useState } from 'react'
import RoleSwitcher from './components/RoleSwitcher'
import StudentDashboard from './components/StudentDashboard'
import WardenDashboard from './components/WardenDashboard'
import AdminDashboard from './components/AdminDashboard'

export default function App() {
  const [role, setRole] = useState('Student')

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-slate-900">HostelHub</h1>
            <RoleSwitcher role={role} setRole={setRole} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {role === 'Student' && <StudentDashboard />}
        {role === 'Warden' && <WardenDashboard />}
        {role === 'Admin' && <AdminDashboard />}
        {role === 'Guest' && (
          <div className="text-center text-slate-500 py-12">Guest view (coming soon)</div>
        )}
      </div>
    </div>
  )
}
