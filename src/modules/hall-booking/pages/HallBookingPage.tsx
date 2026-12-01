
import { useState, useEffect, useRef } from 'react'
import {
  CalendarDays,
  Users,
  MapPin,
  Clock,
  CheckCircle2,
  Plus,
} from 'lucide-react'
import type { UserRole } from '../../../types/roles'

const halls = [
  {
    id: 1,
    name: 'Main Auditorium',
    location: 'Block A',
    capacity: 500,
    facilities: 'Projector, Sound System, AC',
  },
  {
    id: 2,
    name: 'Seminar Hall 1',
    location: 'Block B',
    capacity: 150,
    facilities: 'Projector, AC',
  },
  {
    id: 3,
    name: 'Seminar Hall 2',
    location: 'Block C',
    capacity: 100,
    facilities: 'Smart Board, AC',
  },
  {
    id: 4,
    name: 'Conference Room',
    location: 'Admin Block',
    capacity: 50,
    facilities: 'Projector, Conference Table',
  },
]

function HallBookingPage({ role }: { role: UserRole | null }) {
  const [showForm, setShowForm] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)
const [bookings, setBookings] = useState<any[]>(() => {
  const saved = localStorage.getItem('campusflow_hall_bookings')
  return saved ? JSON.parse(saved) : []
})

 useEffect(() => {
  localStorage.setItem(
    'campusflow_hall_bookings',
    JSON.stringify(bookings),
  )
  }, [bookings])


  const [hallId, setHallId] = useState('')
  const [eventName, setEventName] = useState('')
  const [date, setDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [participants, setParticipants] = useState('')
  const [purpose, setPurpose] = useState('')

  function openBookingForm() {
  setShowForm(true)

  setTimeout(() => {
    formRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }, 100)
}
  function submitBooking(e: React.FormEvent) {
    e.preventDefault()

    const hall = halls.find((h) => h.id === Number(hallId))
    if (!hall) return
  
    // Check if this hall is already approved for the selected date
const alreadyApproved = bookings.some(
  (booking) =>
    booking.hall === hall.name &&
    booking.date === date &&
    booking.status === 'Approved',
)

if (alreadyApproved) {
  alert(
    'This hall is already approved for the selected date. Please choose another hall or date.',
  )
  return
}
    const newBooking = {
      id: Date.now(),
      hall: hall.name,
      eventName,
      date,
      startTime,
      endTime,
      participants,
      purpose,
      status: 'Pending',
    }

   setBookings((prev) => {
  const updated = [newBooking, ...prev]
  localStorage.setItem('campusflow_hall_bookings', JSON.stringify(updated))
  window.dispatchEvent(new Event('hallBookingsUpdated'))
  return updated
})
    setShowForm(false)

    setHallId('')
    setEventName('')
    setDate('')
    setStartTime('')
    setEndTime('')
    setParticipants('')
    setPurpose('')
  }
    function updateBookingStatus(id: number, status: string) {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === id ? { ...booking, status } : booking,
      ),
    )
  }
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Hall Booking</h1>
          <p className="mt-1 text-slate-500">
            Find halls and manage campus event bookings.
          </p>
        </div>

 {role === 'faculty' && (
  <button
    onClick={openBookingForm}
    className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
  >
    <Plus size={18} />
    Book a Hall
  </button>
)}
      </div>

      {/* Hall Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-2">
        {halls.map((hall) => (
          <div
            key={hall.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <MapPin size={22} />
              </div>
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                Available for requests
              </span>
            </div>

            <h3 className="mt-4 text-lg font-semibold">{hall.name}</h3>

            <div className="mt-3 space-y-2 text-sm text-slate-500">
              <p className="flex items-center gap-2">
                <MapPin size={16} /> {hall.location}
              </p>
              <p className="flex items-center gap-2">
                <Users size={16} /> Capacity: {hall.capacity} people
              </p>
              <p>{hall.facilities}</p>
            </div>

            {role === 'faculty' && (
  <button
    onClick={() => {
      setHallId(String(hall.id))
      openBookingForm()
    }}
    className="mt-5 w-full rounded-xl border border-blue-200 py-2.5 font-medium text-blue-600 hover:bg-blue-50"
  >
    Book this Hall
  </button>
)}
          </div>
        ))}
      </div>
    {/* Campus Administrator - Booking Monitoring */}
{role === 'campus_admin' && (
  <div className="space-y-6">
    {/* Booking Overview */}
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-sm text-slate-500">Total Requests</p>
        <h3 className="mt-2 text-2xl font-bold">{bookings.length}</h3>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-sm text-slate-500">Pending Requests</p>
        <h3 className="mt-2 text-2xl font-bold text-amber-600">
          {bookings.filter((b) => b.status === 'Pending').length}
        </h3>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <p className="text-sm text-slate-500">Approved Bookings</p>
        <h3 className="mt-2 text-2xl font-bold text-green-600">
          {bookings.filter((b) => b.status === 'Approved').length}
        </h3>
      </div>
    </div>

    {/* Booking Requests */}
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="mb-4 text-lg font-semibold">
        Faculty Booking Requests
      </h2>

      {bookings.length === 0 ? (
        <div className="py-8 text-center text-slate-500">
          <CalendarDays size={36} className="mx-auto mb-3 text-slate-300" />
          <p>No faculty booking requests yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="rounded-xl border border-slate-200 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{booking.eventName}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {booking.hall}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${
                    booking.status === 'Approved'
                      ? 'bg-green-50 text-green-700'
                      : booking.status === 'Rejected'
                      ? 'bg-red-50 text-red-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {booking.status}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <CalendarDays size={15} /> {booking.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={15} />
                  {booking.startTime} – {booking.endTime}
                </span>
                <span className="flex items-center gap-1">
                  <Users size={15} /> {booking.participants} people
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-600">
                <strong>Purpose:</strong> {booking.purpose}
              </p>

              {booking.status === 'Pending' && (
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() =>
                      updateBookingStatus(booking.id, 'Approved')
                    }
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() =>
                      updateBookingStatus(booking.id, 'Rejected')
                    }
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      
            )}

      {/* Approved Bookings */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">Booked Halls</h2>

        {bookings.filter((b) => b.status === 'Approved').length === 0 ? (
          <div className="py-8 text-center text-slate-500">
            <CheckCircle2 size={36} className="mx-auto mb-3 text-slate-300" />
            <p>No halls have been approved yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings
              .filter((booking) => booking.status === 'Approved')
              .map((booking) => (
                <div
                  key={booking.id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <h3 className="font-semibold">{booking.hall}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {booking.eventName}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={15} /> {booking.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={15} />
                      {booking.startTime} – {booking.endTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={15} /> {booking.participants} people
                    </span>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  </div>
)}
      {/* Booking Form */}
      {role === 'faculty' && showForm && (
        <div 
        ref={formRef}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">New Booking Request</h2>
            <button
              onClick={() => setShowForm(false)}
              className="text-slate-500 hover:text-slate-800"
            >
              Cancel
            </button>
          </div>

          <form onSubmit={submitBooking} className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Hall</label>
              <select
                required
                value={hallId}
                onChange={(e) => setHallId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-3"
              >
                <option value="">Select hall</option>
                {halls.map((hall) => (
                  <option key={hall.id} value={hall.id}>
                    {hall.name} (Capacity: {hall.capacity})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Event Name</label>
              <input
                required
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="e.g. AI Workshop"
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Booking Date</label>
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
              <label className="mb-1 block text-sm font-medium">Participants</label>
              <input
                required
                type="number"
                min="1"
                value={participants}
                onChange={(e) => setParticipants(e.target.value)}
                placeholder="Number of participants"
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Start Time</label>
              <input
                required
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">End Time</label>
              <input
                required
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium">Purpose / Description</label>
              <textarea
                required
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="Describe the event or purpose of booking..."
                rows={3}
                className="w-full rounded-xl border border-slate-300 p-3"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 py-3 font-medium text-white hover:bg-blue-700 md:col-span-2"
            >
              Submit Booking Request
            </button>
          </form>
        </div>
      )}

      {role === 'faculty' && (
  <>
    {/* My Booking Requests */}
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">My Booking Requests</h2>

        {bookings.length === 0 ? (
          <div className="py-8 text-center text-slate-500">
            <CalendarDays size={36} className="mx-auto mb-3 text-slate-300" />
            <p>No booking requests yet.</p>
            <p className="mt-1 text-sm">
              Your submitted requests will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{booking.eventName}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {booking.hall}
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-700">
                    {booking.status}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <CalendarDays size={15} /> {booking.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={15} /> {booking.startTime} – {booking.endTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={15} /> {booking.participants} people
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
        </>
)}

      <div className="rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
        Demo version: booking requests are stored temporarily in the current page.
        Database integration and approval workflow will be added next.
      </div>
    </div>
  )
}

export default HallBookingPage
