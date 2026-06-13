import React from 'react'
import { CreditCard, CheckCircle } from 'lucide-react'

const billingMock = {
  breakdown: [
    { label: 'Room Rent', amount: 5000 },
    { label: 'Electricity', amount: 750 },
    { label: 'Mess Charges', amount: 2200 },
  ],
  payments: [
    { date: '2026-05-10', amount: 5000, method: 'Card' },
    { date: '2026-03-05', amount: 2950, method: 'UPI' },
  ],
}

export default function FeeBilling() {
  const total = billingMock.breakdown.reduce((s, i) => s + i.amount, 0)

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <CreditCard className="h-6 w-6 text-slate-700" />
          <h2 className="text-2xl font-bold text-slate-900">Fee & Billing</h2>
        </div>
        <p className="text-slate-600">View your charges and payment history</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
        <div className="text-sm font-semibold text-slate-700 mb-4">Charges Breakdown</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody>
              {billingMock.breakdown.map((b, idx) => (
                <tr key={b.label} className={`${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
                  <td className="px-4 py-3 font-medium text-slate-900">{b.label}</td>
                  <td className="px-4 py-3 text-right text-slate-900">₹{b.amount}</td>
                </tr>
              ))}
              <tr className="border-t border-slate-200 bg-indigo-50 font-semibold">
                <td className="px-4 py-3 text-slate-900">Total Due</td>
                <td className="px-4 py-3 text-right text-indigo-600">₹{total}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">Pay Now</button>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center space-x-2 mb-4">
          <CheckCircle className="h-5 w-5 text-slate-700" />
          <div className="text-sm font-semibold text-slate-700">Payment History</div>
        </div>
        <div className="space-y-3">
          {billingMock.payments.map((p) => (
            <div key={p.date} className="flex justify-between items-center p-4 border border-slate-100 rounded-lg bg-slate-50 hover:bg-slate-100 transition">
              <div>
                <div className="font-semibold text-slate-900">₹{p.amount}</div>
                <div className="text-xs text-slate-600">{p.date} • {p.method}</div>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Paid</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
