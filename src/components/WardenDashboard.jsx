import React, { useState } from 'react'
import { BarChart3, AlertCircle, Calendar, LogIn } from 'lucide-react'

const mockStats = {
  totalRooms: 24,
  occupied: 18,
  maintenance: 2,
}

const mockComplaints = [
  { id: 1, student: 'Aarav Kumar', category: 'Plumbing', desc: 'Leaky tap', status: 'pending' },
  { id: 2, student: 'Riya Sharma', category: 'Electricity', desc: 'Fan not working', status: 'in-progress' },
]

const mockLeaves = [
  { id: 1, student: 'Vikram Singh', from: '2026-06-20', to: '2026-06-22', reason: 'Family', status: 'pending' },
  { id: 2, student: 'Aarav Kumar', from: '2026-05-05', to: '2026-05-06', reason: 'Medical', status: 'approved' },
]

const mockGateLog = [
  { id: 1, visitor: 'Mr. Sharma', date: '2026-06-10 10:15', purpose: 'Delivery', verifiedBy: 'Security A' },
  { id: 2, visitor: 'Mrs. Patel', date: '2026-06-11 14:05', purpose: 'Visit', verifiedBy: 'Security B' },
]

export default function WardenDashboard() {
  const [complaints, setComplaints] = useState(mockComplaints)
  const [leaves, setLeaves] = useState(mockLeaves)
  const [gateLog] = useState(mockGateLog)

  function StatusBadge({ status }) {
    let bg, text, label
    if (status === 'pending') {
      bg = 'bg-amber-100'
      text = 'text-amber-800'
      label = 'Pending'
    } else if (status === 'in-progress') {
      bg = 'bg-blue-100'
      text = 'text-blue-800'
      label = 'In Progress'
    } else if (status === 'approved') {
      bg = 'bg-green-100'
      text = 'text-green-800'
      label = 'Approved'
    } else {
      bg = 'bg-red-100'
      text = 'text-red-800'
      label = 'Rejected'
    }
    return <span className={`${bg} ${text} px-3 py-1 rounded-full text-xs font-medium`}>{label}</span>
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <BarChart3 className="h-6 w-6 text-slate-700" />
          <h1 className="text-3xl font-bold text-slate-900">Warden Dashboard</h1>
        </div>
        <p className="text-slate-600">Manage hostel occupancy, complaints, and approvals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
          <p className="text-sm font-medium text-slate-600 mb-2">Total Rooms</p>
          <p className="text-3xl font-bold text-slate-900">{mockStats.totalRooms}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
          <p className="text-sm font-medium text-slate-600 mb-2">Occupied</p>
          <p className="text-3xl font-bold text-slate-900">{mockStats.occupied}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
          <p className="text-sm font-medium text-slate-600 mb-2">Under Maintenance</p>
          <p className="text-3xl font-bold text-slate-900">{mockStats.maintenance}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-4">
            <AlertCircle className="h-5 w-5 text-slate-700" />
            <h2 className="font-semibold text-slate-900">Pending Complaints</h2>
          </div>
          <div className="space-y-3">
            {complaints.filter(c => c.status === 'pending').map(c => (
              <div key={c.id} className="p-3 border border-slate-200 rounded-lg hover:border-slate-300 transition">
                <div className="font-medium text-slate-900">{c.student}</div>
                <div className="text-sm text-slate-600 mt-1">{c.category} • {c.desc}</div>
              </div>
            ))}
            {complaints.filter(c => c.status === 'pending').length === 0 && <div className="text-sm text-slate-500 text-center py-8">No pending complaints</div>}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Calendar className="h-5 w-5 text-slate-700" />
            <h2 className="font-semibold text-slate-900">Pending Leave Requests</h2>
          </div>
          <div className="space-y-3">
            {leaves.filter(l => l.status === 'pending').map(l => (
              <div key={l.id} className="p-3 border border-slate-200 rounded-lg hover:border-slate-300 transition">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">{l.student}</div>
                    <div className="text-sm text-slate-600 mt-1">{l.from} → {l.to} • {l.reason}</div>
                  </div>
                  <div className="ml-4 flex gap-2 flex-shrink-0">
                    <button onClick={() => approveLeave(l.id)} className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition">Approve</button>
                    <button onClick={() => rejectLeave(l.id)} className="px-3 py-1 bg-red-500 text-white rounded-lg text-xs font-medium hover:bg-red-600 transition">Reject</button>
                  </div>
                </div>
              </div>
            ))}
            {leaves.filter(l => l.status === 'pending').length === 0 && <div className="text-sm text-slate-500 text-center py-8">No pending requests</div>}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center space-x-2 mb-4">
          <LogIn className="h-5 w-5 text-slate-700" />
          <h2 className="font-semibold text-slate-900">Gate Entry Log</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-900">Date</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Visitor</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Purpose</th>
                <th className="px-4 py-3 font-semibold text-slate-900">Verified By</th>
              </tr>
            </thead>
            <tbody>
              {gateLog.map((g, idx) => (
                <tr key={g.id} className={`border-t border-slate-200 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                  <td className="px-4 py-3 text-slate-900">{g.date}</td>
                  <td className="px-4 py-3 text-slate-900">{g.visitor}</td>
                  <td className="px-4 py-3 text-slate-600">{g.purpose}</td>
                  <td className="px-4 py-3 text-slate-600">{g.verifiedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
