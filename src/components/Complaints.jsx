import React, { useState } from 'react'
import { AlertCircle } from 'lucide-react'

const initialComplaints = [
  { id: 1, category: 'Plumbing', desc: 'Leaky wash basin', status: 'pending', date: '2026-06-01' },
  { id: 2, category: 'Electricity', desc: 'Light flickering', status: 'in-progress', date: '2026-05-20' },
]

export default function Complaints() {
  const [complaints, setComplaints] = useState(initialComplaints)
  const [form, setForm] = useState({ category: 'Other', desc: '' })

  function submit(e) {
    e.preventDefault()
    const next = {
      id: Date.now(),
      category: form.category,
      desc: form.desc,
      status: 'pending',
      date: new Date().toISOString().slice(0, 10),
    }
    setComplaints((s) => [next, ...s])
    setForm({ category: 'Other', desc: '' })
  }

  function Badge({ status }) {
    let bg, text, label
    if (status === 'pending') {
      bg = 'bg-amber-100'
      text = 'text-amber-800'
      label = 'Pending'
    } else if (status === 'in-progress') {
      bg = 'bg-blue-100'
      text = 'text-blue-800'
      label = 'In Progress'
    } else {
      bg = 'bg-green-100'
      text = 'text-green-800'
      label = 'Resolved'
    }
    return <span className={`${bg} ${text} px-3 py-1 rounded-full text-xs font-medium`}>{label}</span>
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <AlertCircle className="h-6 w-6 text-slate-700" />
          <h2 className="text-2xl font-bold text-slate-900">Complaints</h2>
        </div>
        <p className="text-slate-600">Submit and track your maintenance requests</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-slate-800 mb-4">Submit New Complaint</h3>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>Plumbing</option>
              <option>Electricity</option>
              <option>Housekeeping</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <textarea
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
              className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows={3}
              placeholder="Describe the issue..."
            />
          </div>

          <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">Submit Complaint</button>
        </form>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-slate-800 mb-4">Past Complaints</h3>
        <div className="space-y-3">
          {complaints.map((c) => (
            <div key={c.id} className="p-4 border border-slate-200 rounded-lg hover:border-slate-300 transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="font-medium text-slate-900">{c.category}</div>
                  <div className="text-sm text-slate-600 mt-1">{c.desc}</div>
                  <div className="text-xs text-slate-500 mt-2">{c.date}</div>
                </div>
                <div className="ml-4 flex-shrink-0">
                  <Badge status={c.status} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
