
import { useState, useEffect, useRef } from 'react'
import {
  DoorOpen,
  Clock,
  CheckCircle2,
  XCircle,
  Plus,
  User,
  CalendarDays,
} from 'lucide-react'
import type { UserRole } from '../../../types/roles'

type PassRequest = {
  id: number
  student: string
  registerNo: string
  destination: string
  reason: string
  date: string
  departure: string
  returnTime: string
  status: 'Pending' | 'Faculty Approved' | 'Approved' | 'Rejected'
}

function GatePassPage({ role }: { role: UserRole | null }) {
  const [showForm, setShowForm] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)
  const [requests, setRequests] = useState<PassRequest[]>(() => {
  const saved = localStorage.getItem('campusflow_gate_passes')
  return saved ? JSON.parse(saved) : []
})

useEffect(() => {
  localStorage.setItem(
    'campusflow_gate_passes',
    JSON.stringify(requests),
  )
}, [requests])

  const [student, setStudent] = useState('')
  const [registerNo, setRegisterNo] = useState('')
  const [destination, setDestination] = useState('')
  const [reason, setReason] = useState('')
  const [date, setDate] = useState('')
  const [departure, setDeparture] = useState('')
  const [returnTime, setReturnTime] = useState('')

  function openGatePassForm() {
  setShowForm(true)

  setTimeout(() => {
    formRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }, 100)
}
  function submitRequest(e: React.FormEvent) {
    e.preventDefault()

    const newRequest: PassRequest = {
      id: Date.now(),
      student,
      registerNo,
      destination,
      reason,
      date,
      departure,
      returnTime,
      status: 'Pending',
    }

    setRequests((prev) => [newRequest, ...prev])
    setShowForm(false)

    setStudent('')
    setRegisterNo('')
    setDestination('')
    setReason('')
    setDate('')
    setDeparture('')
    setReturnTime('')
  }

  function updateStatus(
  id: number,
  status: 'Faculty Approved' | 'Approved' | 'Rejected',
) {
  setRequests((prev) =>
    prev.map((request) =>
      request.id === id ? { ...request, status } : request,
    ),
  )
}

  
   const pending = requests.filter((r) => r.status === 'Pending').length

const facultyApproved = requests.filter(
  (r) => r.status === 'Faculty Approved',
).length

const approved = requests.filter((r) => r.status === 'Approved').length

const rejected = requests.filter((r) => r.status === 'Rejected').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Gate Pass Management</h1>
          <p className="mt-1 text-slate-500">
            Request, review and track student campus exit passes.
          </p>
        </div>

       {role === 'student' && (
        <button
          onClick={openGatePassForm}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-medium text-white hover:bg-violet-700"
        >
          <Plus size={18} />
          New Gate Pass
        </button>
        )}
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Pending Requests</p>
          <h2 className="mt-2 text-3xl font-bold text-amber-600">{pending}</h2>
        </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Faculty Approved</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {facultyApproved}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Awaiting HOD final approval
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Approved Passes</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">{approved}</h2>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Rejected Requests</p>
          <h2 className="mt-2 text-3xl font-bold text-red-600">{rejected}</h2>
        </div>
      </div>

      {/* Request Form */}
      {role === 'student' && showForm && (
        <div 
        ref={formRef}
        className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Gate Pass Request Form</h2>
            <button
              onClick={() => setShowForm(false)}
              className="text-sm text-slate-500 hover:text-slate-800"
            >
              Cancel
            </button>
          </div>

          <form onSubmit={submitRequest} className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Student Name</label>
              <input
                required
                value={student}
                onChange={(e) => setStudent(e.target.value)}
                placeholder="Enter student name"
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Register Number</label>
              <input
                required
                value={registerNo}
                onChange={(e) => setRegisterNo(e.target.value)}
                placeholder="Enter register number"
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Destination</label>
              <input
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where are you going?"
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Date</label>
              <input
                required
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Departure Time</label>
              <input
                required
                type="time"
                value={departure}
                onChange={(e) => setDeparture(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Expected Return Time</label>
              <input
                required
                type="time"
                value={returnTime}
                onChange={(e) => setReturnTime(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium">Reason for Leaving</label>
              <textarea
                required
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter the reason for your gate pass..."
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-violet-600 py-3 font-medium text-white hover:bg-violet-700 md:col-span-2"
            >
              Submit Gate Pass Request
            </button>
          </form>
        </div>
      )}

      {/* Request List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">Gate Pass Requests</h2>

        <div className="space-y-4">
          {requests.length === 0 ? (
  <p className="rounded-xl bg-slate-50 p-6 text-center text-slate-500">
    No gate pass requests yet.
  </p>
) : (
  requests.map((request) => (
            <div
              key={request.id}
              className="rounded-xl border border-slate-200 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{request.student}</h3>
                  <p className="text-sm text-slate-500">{request.registerNo}</p>
                </div>

                <span
  className={`rounded-full px-3 py-1 text-sm font-medium ${
    request.status === 'Pending'
      ? 'bg-amber-50 text-amber-700'
      : request.status === 'Faculty Approved'
        ? 'bg-blue-50 text-blue-700'
        : request.status === 'Approved'
          ? 'bg-green-50 text-green-700'
          : 'bg-red-50 text-red-700'
  }`}
>
  {request.status}
</span>
              </div>

              <div className="mt-4 grid gap-3 text-sm text-slate-500 sm:grid-cols-2">
                <p className="flex items-center gap-2">
                  <DoorOpen size={16} /> Destination: {request.destination}
                </p>
                <p className="flex items-center gap-2">
                  <CalendarDays size={16} /> Date: {request.date}
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={16} /> {request.departure} – {request.returnTime}
                </p>
                <p className="flex items-center gap-2">
                  <User size={16} /> Reason: {request.reason}
                </p>
              </div>

              {request.status === 'Approved' && (
  <div className="mt-4 rounded-xl bg-green-50 p-4">
    <div className="flex items-center gap-2 font-medium text-green-700">
      <CheckCircle2 size={18} />
      Fully Approved — Ready for Security Verification
    </div>

    <p className="mt-1 text-sm text-green-700">
      Demo Pass ID: GP-{request.id}
    </p>

    <p className="mt-1 text-xs text-green-600">
      Approved by Faculty and HOD. Present this pass ID to campus security for verification.
    </p>
  </div>
)}

             {/* Faculty: First-Level Approval */}
{role === 'faculty' && request.status === 'Pending' && (
  <div className="mt-4 flex flex-wrap gap-2">
    <button
      onClick={() => updateStatus(request.id, 'Faculty Approved')}
      className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
    >
      <CheckCircle2 size={16} />
      Approve
    </button>

    <button
      onClick={() => updateStatus(request.id, 'Rejected')}
      className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
    >
      <XCircle size={16} />
      Reject
    </button>
  </div>
)}

{/* HOD: Final Approval */}
{role === 'hod' && request.status === 'Faculty Approved' && (
  <div className="mt-4 flex flex-wrap gap-2">
    <button
      onClick={() => updateStatus(request.id, 'Approved')}
      className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
    >
      <CheckCircle2 size={16} />
      Final Approve
    </button>

    <button
      onClick={() => updateStatus(request.id, 'Rejected')}
      className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
    >
      <XCircle size={16} />
      Reject
    </button>
  </div>
)} 
                    </div>
          ))
        )}
        </div>
      </div>   

      <div className="rounded-xl bg-violet-50 p-4 text-sm text-violet-700">
        Demo version: requests and approvals are temporary page data. Real
        authentication, GPS geofencing, QR scanning and database storage will
        be integrated in later development.
      </div>
    </div>
  )
}

export default GatePassPage
