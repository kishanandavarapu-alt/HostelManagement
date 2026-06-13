import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { TrendingUp, PieChart as PieChartIcon, AlertTriangle } from 'lucide-react'

const occupancyData = [
  { month: 'Jan', occupancy: 68 },
  { month: 'Feb', occupancy: 72 },
  { month: 'Mar', occupancy: 78 },
  { month: 'Apr', occupancy: 83 },
  { month: 'May', occupancy: 88 },
  { month: 'Jun', occupancy: 91 },
]

const complaintData = [
  { name: 'Plumbing', value: 18 },
  { name: 'Electricity', value: 14 },
  { name: 'Housekeeping', value: 10 },
  { name: 'Other', value: 8 },
]

const COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b']

export default function AdminDashboard() {
  const currentOccupancy = occupancyData[occupancyData.length - 1].occupancy
  const alert = currentOccupancy > 90

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <TrendingUp className="h-6 w-6 text-slate-700" />
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
        </div>
        <p className="text-slate-600">System analytics and occupancy overview</p>
      </div>

      <div className={`rounded-xl p-8 text-white ${alert ? 'bg-red-600' : 'bg-emerald-600'}`}>
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm uppercase tracking-widest font-semibold opacity-90">Crowd Alert</div>
            <div className="mt-3 text-4xl font-bold">{currentOccupancy}%</div>
            <div className="mt-2 text-sm opacity-90 max-w-xs">
              {alert
                ? 'High occupancy detected — take action to ease crowding'
                : 'Occupancy is within a safe range'}
            </div>
          </div>
          {alert && <AlertTriangle className="h-12 w-12 opacity-80" />}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="h-5 w-5 text-slate-700" />
            <h2 className="font-semibold text-slate-900">Occupancy Trend (Last 6 Months)</h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={occupancyData} margin={{ top: 5, right: 30, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis unit="%" stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#f1f5f9', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.5rem'
                  }}
                />
                <Line type="monotone" dataKey="occupancy" stroke="#4f46e5" strokeWidth={3} dot={{ fill: '#4f46e5', r: 5 }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-4">
            <PieChartIcon className="h-5 w-5 text-slate-700" />
            <h2 className="font-semibold text-slate-900">Complaint Breakdown</h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={complaintData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                  {complaintData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#f1f5f9', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '0.5rem'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
