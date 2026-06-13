import React, { useState } from 'react'
import { DoorOpen } from 'lucide-react'

export default function GateEntry() {
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState(null)

  function startScan() {
    setStatus('scanning')
    setResult(null)

    setTimeout(() => {
      const success = Math.random() > 0.4
      if (success) {
        setStatus('success')
        setResult({
          label: '✓ Identity Verified',
          detail: 'John Doe, Room 204',
          confidence: '98.7%',
        })
      } else {
        setStatus('failure')
        setResult({
          label: '✗ No match found',
          detail: 'Please use manual entry',
        })
      }
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <DoorOpen className="h-6 w-6 text-slate-700" />
          <h2 className="text-2xl font-bold text-slate-900">Gate Entry Verification</h2>
        </div>
        <p className="text-slate-600">AI-powered identity verification at gate entry</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 flex items-center justify-center min-h-72">
        <div className="text-center">
          <div className="mb-4 text-sm uppercase tracking-widest font-semibold text-slate-600">Camera Feed</div>
          <div className={`text-7xl mb-4 transition-all ${status === 'scanning' ? 'animate-pulse text-indigo-500' : 'text-slate-400'}`}>📷</div>
          <div className="text-slate-600">
            {status === 'scanning' ? <div className="font-medium">Analyzing face...</div> : <div className="text-sm">AI identity verification will appear here</div>}
          </div>
        </div>
      </div>

      <button
        onClick={startScan}
        disabled={status === 'scanning'}
        className={`w-full px-6 py-3 rounded-lg font-medium transition ${status === 'scanning' ? 'bg-slate-300 text-slate-600 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
      >
        {status === 'scanning' ? 'Scanning...' : 'Scan ID'}
      </button>

      {status === 'success' && result && (
        <div className="bg-green-50 rounded-xl border border-green-200 shadow-sm p-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white text-2xl animate-pulse">✓</div>
            </div>
            <div>
              <div className="font-semibold text-green-900 text-lg">{result.label}</div>
              <div className="text-sm text-green-800 mt-1">{result.detail}</div>
              <div className="text-xs text-green-700 mt-2 font-medium">Match confidence: {result.confidence}</div>
            </div>
          </div>
        </div>
      )}

      {status === 'failure' && result && (
        <div className="bg-red-50 rounded-xl border border-red-200 shadow-sm p-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white text-2xl">✗</div>
            </div>
            <div>
              <div className="font-semibold text-red-900 text-lg">{result.label}</div>
              <div className="text-sm text-red-800 mt-1">{result.detail}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
