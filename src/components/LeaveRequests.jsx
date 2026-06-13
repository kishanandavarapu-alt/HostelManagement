import React, { useState } from 'react'
import { Calendar } from 'lucide-react'

const initialRequests = [
  { id: 1, from: '2026-04-10', to: '2026-04-12', reason: 'Family function', status: 'approved' },
  { id: 2, from: '2026-05-02', to: '2026-05-04', reason: 'Medical', status: 'pending' },
]

export default function LeaveRequests() {
  const [requests, setRequests] = useState(initialRequests)
  const [form, setForm] = useState({ from: '', to: '', reason: '' })

  function submit(e) {
    e.preventDefault()
    const next = { id: Date.now(), ...form, status: 'pending' }
    setRequests((s) => [next, ...s])
    setForm({ from: '', to: '', reason: '' })
  }

  function Badge({ status }) {
    let bg, text, label
    if (status === 'pending') {
      bg = 'bg-amber-100'
      text = 'text-amber-800'
      label = 'Pending'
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
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <Calendar className="h-6 w-6 text-slate-700" />
          <h2 className="text-2xl font-bold text-slate-900">Leave Request</h2>
        </div>
        <p className="text-slate-600">Request leave from your hostel</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-slate-800 mb-4">Submit New Request</h3>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">From</label>
              <input type="date" value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">To</label>
              <input type="date" value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Reason</label>
            <textarea value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" rows={3} placeholder="Reason for leave..." />
          </div>

          <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">Submit Request</button>
        </form>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-slate-800 mb-4">Past Requests</h3>
        <div className="space-y-3">
          {requests.map((r) => (
            <div key={r.id} className="p-4 border border-slate-200 rounded-lg hover:border-slate-300 transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="font-medium text-slate-900">{r.from} → {r.to}</div>
                  <div className="text-sm text-slate-600 mt-1">{r.reason}</div>
                </div>
                <div className="ml-4 flex-shrink-0">
                  <Badge status={r.status} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
