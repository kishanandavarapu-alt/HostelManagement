import React from 'react'

const roles = ['Student', 'Warden', 'Admin', 'Guest']

export default function RoleSwitcher({ role, setRole }) {
  return (
    <div className="flex items-center space-x-2">
      {roles.map((r) => (
        <button
          key={r}
          onClick={() => setRole(r)}
          className={`px-3 py-1 rounded-md border ${
            r === role ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700'
          }`}
        >
          {r}
        </button>
      ))}
    </div>
  )
}
