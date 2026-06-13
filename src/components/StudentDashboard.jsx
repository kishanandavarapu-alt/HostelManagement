import React, { useState } from 'react'
import RoomAllocation from './RoomAllocation'
import FeeBilling from './FeeBilling'
import Complaints from './Complaints'
import LeaveRequests from './LeaveRequests'
import GatePass from './GatePass'
import GateEntry from './GateEntry'
import { FileWarning, Calendar, QrCode, DoorOpen, Home, Users, CreditCard } from 'lucide-react'

const mockStudent = {
  name: 'Aarav Kumar',
  room: '2-03',
  roommates: ['Riya Sharma', 'Vikram Singh'],
  fee: {
    paid: false,
    dueAmount: 1250,
  },
}

export default function StudentDashboard() {
  const [showRooms, setShowRooms] = useState(false)
  const [page, setPage] = useState('main') // main | rooms | fees | complaints | leaves

  return (
    <div className="min-h-screen -mx-6 -my-6 px-6 py-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Welcome Header */}
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-slate-900">Welcome back, {mockStudent.name}</h2>
          <p className="text-slate-600">Room {mockStudent.room}</p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Room Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex items-start space-x-4">
            <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
              <Home className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600">Room Number</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">{mockStudent.room}</p>
            </div>
          </div>

          {/* Roommates Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex items-start space-x-4">
            <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
              <Users className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600">Roommates</p>
              <div className="space-y-1 mt-1">
                {mockStudent.roommates.map((r) => (
                  <p key={r} className="text-sm font-medium text-slate-900">{r}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Fee Status Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex items-start space-x-4">
            <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
              <CreditCard className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600">Fee Status</p>
              <div className="mt-2">
                {mockStudent.fee.paid ? (
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-lg font-semibold">Paid</span>
                ) : (
                  <div className="space-y-2">
                    <div className="inline-block px-4 py-2 bg-red-100 text-red-800 rounded-lg font-semibold text-lg">
                      Due: ₹{mockStudent.fee.dueAmount}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              <button onClick={() => setPage('rooms')} className="px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition">Room Allocation</button>
              <button onClick={() => setPage('fees')} className="px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition">Fee & Billing</button>
              <button onClick={() => setPage('complaints')} className="px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition">Complaints</button>
              <button onClick={() => setPage('leaves')} className="px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition">Leave Request</button>
              <button onClick={() => setPage('gate')} className="px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition">Gate Pass</button>
              <button onClick={() => setPage('entry')} className="px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition">Gate Entry</button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button onClick={() => setPage('complaints')} className="group text-left rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 p-4 transition shadow-sm hover:shadow-md">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700 group-hover:bg-slate-200 transition">
                <FileWarning className="h-5 w-5" />
              </div>
              <div className="mt-3 text-sm font-semibold text-slate-900">Log a Complaint</div>
            </button>

            <button onClick={() => setPage('leaves')} className="group text-left rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 p-4 transition shadow-sm hover:shadow-md">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700 group-hover:bg-slate-200 transition">
                <Calendar className="h-5 w-5" />
              </div>
              <div className="mt-3 text-sm font-semibold text-slate-900">Apply for Leave</div>
            </button>

            <button onClick={() => setPage('gate')} className="group text-left rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 p-4 transition shadow-sm hover:shadow-md">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700 group-hover:bg-slate-200 transition">
                <QrCode className="h-5 w-5" />
              </div>
              <div className="mt-3 text-sm font-semibold text-slate-900">Request Gate Pass</div>
            </button>

            <button onClick={() => setPage('entry')} className="group text-left rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 p-4 transition shadow-sm hover:shadow-md">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700 group-hover:bg-slate-200 transition">
                <DoorOpen className="h-5 w-5" />
              </div>
              <div className="mt-3 text-sm font-semibold text-slate-900">Gate Entry</div>
            </button>
          </div>
        </div>

        {/* Page Content */}
        <div>
          {page === 'rooms' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <RoomAllocation studentRoom={mockStudent.room} />
            </div>
          )}

          {page === 'fees' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <FeeBilling />
            </div>
          )}

          {page === 'complaints' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <Complaints />
            </div>
          )}

          {page === 'leaves' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <LeaveRequests />
            </div>
          )}
          {page === 'gate' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <GatePass />
            </div>
          )}
          {page === 'entry' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <GateEntry />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
