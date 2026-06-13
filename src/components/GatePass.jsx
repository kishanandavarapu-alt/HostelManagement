import React, { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { QrCode } from 'lucide-react'

export default function GatePass() {
  const [form, setForm] = useState({ visitor: '', date: '', purpose: '' })
  const [passData, setPassData] = useState(null)

  function submit(e) {
    e.preventDefault()
    const data = { ...form, issuedAt: new Date().toISOString() }
    setPassData(data)
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <QrCode className="h-6 w-6 text-slate-700" />
          <h2 className="text-2xl font-bold text-slate-900">Gate Pass</h2>
        </div>
        <p className="text-slate-600">Request a visitor pass with QR code</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-slate-800 mb-4">Generate Visitor Pass</h3>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Visitor Name</label>
            <input className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" value={form.visitor} onChange={(e) => setForm({ ...form, visitor: e.target.value })} placeholder="Full name" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
            <input type="date" className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Purpose</label>
            <input className="block w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} placeholder="Visit purpose" />
          </div>

          <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition" type="submit">Generate Pass</button>
        </form>
      </div>

      {passData && (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
          <h3 className="text-sm font-semibold text-slate-800 mb-4">Your Visitor Pass</h3>
          <div className="flex items-center space-x-6">
            <div className="flex-shrink-0">
              <QRCodeSVG value={JSON.stringify(passData)} width={128} height={128} />
            </div>
            <div className="flex-1 space-y-2">
              <div>
                <p className="text-xs font-medium text-slate-600">Visitor Name</p>
                <p className="font-semibold text-slate-900">{passData.visitor}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-600">Date</p>
                <p className="font-semibold text-slate-900">{passData.date}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-600">Purpose</p>
                <p className="font-semibold text-slate-900">{passData.purpose}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
