import React, { useState } from 'react'
import { Building2, CheckCircle, AlertCircle } from 'lucide-react'

// Generate mock data for 4 floors x 6 rooms
function buildMockRooms(studentRoom) {
  const floors = [4, 3, 2, 1]
  const cols = 6
  const rooms = []

  for (const floor of floors) {
    const row = []
    for (let i = 1; i <= cols; i++) {
      const roomId = `${floor}-${String(i).padStart(2, '0')}` // e.g. 2-03
      // deterministic status assignment
      let status = 'available'
      if ((floor + i) % 5 === 0) status = 'maintenance'
      else if ((floor + i) % 3 === 0) status = 'occupied'

      // make sure student's room is occupied
      if (roomId === studentRoom) status = 'occupied'

      const occupants = status === 'occupied' ? [`Student ${floor}${i}`, `Occupant ${i}`] : []
      const capacity = 2

      row.push({ roomId, floor, index: i, status, occupants, capacity })
    }
    rooms.push(row)
  }

  return rooms
}

export default function RoomAllocation({ studentRoom }) {
  const rooms = buildMockRooms(studentRoom)
  const [selected, setSelected] = useState(null)

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <Building2 className="h-6 w-6 text-slate-700" />
          <h2 className="text-2xl font-bold text-slate-900">Room Allocation</h2>
        </div>
        <p className="text-slate-600">Click a room to view occupant details and capacity</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 space-y-4">
        <div className="space-y-2">
          {rooms.map((row, rowIdx) => (
            <div key={rowIdx} className="flex gap-2 flex-wrap">
              {row.map((r) => {
                const base = 'w-20 h-16 flex items-center justify-center rounded-lg cursor-pointer border text-xs font-medium transition-all'
                const bg =
                  r.status === 'available'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-300 hover:bg-emerald-100'
                    : r.status === 'occupied'
                    ? 'bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-300 hover:bg-blue-100'
                    : 'bg-slate-100 text-slate-600 border-slate-200 hover:border-slate-300'

                const highlight = r.roomId === studentRoom ? 'ring-2 ring-indigo-500' : ''

                return (
                  <button
                    key={r.roomId}
                    className={`${base} ${bg} ${highlight}`}
                    onClick={() => setSelected(r)}
                  >
                    <div className="text-center">
                      <div>{r.roomId}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center space-x-3 mb-4">
            <CheckCircle className="h-6 w-6 text-slate-700" />
            <h3 className="text-lg font-semibold text-slate-900">Room {selected.roomId}</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-slate-600">Capacity</p>
              <p className="text-slate-900">{selected.capacity} occupants</p>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600 mb-2">Occupants</p>
              {selected.occupants.length ? (
                <ul className="space-y-1">
                  {selected.occupants.map((o) => (
                    <li key={o} className="text-slate-700">• {o}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-500">No occupants</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
