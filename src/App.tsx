import { useState, useEffect } from 'react'
import {
  LayoutDashboard,
  CalendarDays,
  DoorOpen,
  Users,
  Settings,
  Bell,
  Search,
  Menu,
  Building2,
  Clock,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import HallBookingPage from './modules/hall-booking/pages/HallBookingPage'
import GatePassPage from './modules/gate-pass/pages/GatePassPage'
import { getNavigationForRole } from './config/navigation'
import type { UserRole } from './types/roles'



type Page = 'Dashboard' | 'Hall Booking' | 'Gate Pass' | 'Users' | 'Settings'

function App() {
  const [activePage, setActivePage] = useState<Page>('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)

// Temporary demo login
const [currentRole, setCurrentRole] = useState<UserRole | null>(null)
const [demoEmail, setDemoEmail] = useState('')
const [demoPassword, setDemoPassword] = useState('')
const [selectedRole, setSelectedRole] = useState<UserRole>('campus_admin')
const [loginError, setLoginError] = useState('')

const iconMap = {
  Dashboard: LayoutDashboard,
  'Hall Booking': CalendarDays,
  'Gate Pass': DoorOpen,
  Users: Users,
  Settings: Settings,
}

const navigation = currentRole
  ? getNavigationForRole(currentRole).map((item) => ({
      name: item.label as Page,
      icon: iconMap[item.label as keyof typeof iconMap],
    }))
  : []

 if (!currentRole) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <Building2 size={28} />
          </div>

          <h1 className="text-2xl font-bold text-slate-800">
            CampusFlow
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Smart Campus Management System
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()

            if (!demoEmail.trim() || !demoPassword.trim()) {
              setLoginError('Please enter your email and password.')
              return
            }

           setLoginError('')
setCurrentRole(selectedRole)
setActivePage(
  selectedRole === 'student' || selectedRole === 'security'
    ? 'Gate Pass'
    : 'Dashboard',
)
          }}
          className="space-y-5"
        >
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Email ID
            </label>
            <input
              type="email"
              value={demoEmail}
              onChange={(e) => setDemoEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              value={demoPassword}
              onChange={(e) => setDemoPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Login as
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as UserRole)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="campus_admin">Campus Administrator</option>
              <option value="hod">Head of Department</option>
              <option value="faculty">Faculty / Staff</option>
              <option value="student">Student</option>
              <option value="security">Security Personnel</option>
            </select>
          </div>

          {loginError && (
            <p className="text-sm text-red-600">{loginError}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Login to CampusFlow
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          Temporary demo login for project presentation
        </p>
      </div>
    </div>
  )
}

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'w-64' : 'w-20'
          } bg-slate-900 text-white transition-all duration-300`}
        >
          <div className="flex h-20 items-center gap-3 border-b border-slate-700 px-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500">
              <Building2 size={22} />
            </div>

            {sidebarOpen && (
              <div>
                <h1 className="text-xl font-bold">CampusFlow</h1>
                <p className="text-xs text-slate-400">Campus Management</p>
              </div>
            )}
          </div>

          <div className="px-4 py-6">
            {sidebarOpen && (
              <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Main Menu
              </p>
            )}

            <nav className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = activePage === item.name

                return (
                  <button
                    key={item.name}
                    onClick={() => setActivePage(item.name)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon size={20} />
                    {sidebarOpen && (
                      <span className="font-medium">{item.name}</span>
                    )}
                  </button>
                )
              })}
            </nav>

          <div className="mt-10 border-t border-slate-700 pt-5">
 
</div>
          </div>
        </aside>

        {/* Main Area */}
        <main className="flex-1 overflow-hidden">

          {/* Topbar */}
          <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <Menu size={22} />
              </button>

              <div>
                <h2 className="text-lg font-semibold">{activePage}</h2>
                <p className="text-sm text-slate-500">
                  Campus Management System
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="rounded-full p-2 hover:bg-slate-100">
                <Search size={20} />
              </button>

              <button className="relative rounded-full p-2 hover:bg-slate-100">
                <Bell size={20} />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
              </button>

              <div className="flex items-center gap-3">
  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
    {currentRole === 'campus_admin'
      ? 'A'
      : currentRole === 'hod'
      ? 'H'
      : currentRole === 'faculty'
      ? 'F'
      : currentRole === 'student'
      ? 'S'
      : 'G'}
  </div>

  <div className="hidden sm:block">
    <p className="text-sm font-semibold">
      {currentRole === 'campus_admin'
        ? 'Campus Administrator'
        : currentRole === 'hod'
        ? 'HOD'
        : currentRole === 'faculty'
        ? 'Faculty / Staff'
        : currentRole === 'student'
        ? 'Student'
        : 'Security Personnel'}
    </p>
    <p className="text-xs text-slate-500">{demoEmail}</p>
  </div>

  <button
    onClick={() => {
      setCurrentRole(null)
      setDemoPassword('')
      setActivePage('Dashboard')
    }}
    className="ml-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
  >
    Logout
   </button>
</div>
</div>
          </header>

          {/* Page Content */}
          <div className="p-6 md:p-8">

           {activePage === 'Dashboard' && currentRole !== 'student' && (
  currentRole === 'campus_admin' ? (
    <CampusAdminDashboard />
  ) : currentRole === 'faculty' ? (
    <FacultyDashboard />
  ) : (
              <>
                <div className="mb-8">
                  <h1 className="text-2xl font-bold">Welcome to CampusFlow 👋</h1>
                  <p className="mt-1 text-slate-500">
                    Manage your campus activities from one place.
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard
                    title="Total Halls"
                    value="08"
                    description="Available campus halls"
                    icon={<Building2 size={22} />}
                  />
                  <StatCard
                    title="Booking Requests"
                    value="12"
                    description="Awaiting approval"
                    icon={<CalendarDays size={22} />}
                  />
                  <StatCard
                    title="Pending Gate Passes"
                    value="06"
                    description="Awaiting approval"
                    icon={<Clock size={22} />}
                  />
                  <StatCard
                    title="Approved Requests"
                    value="18"
                    description="Requests approved"
                    icon={<CheckCircle2 size={22} />}
                  />
                </div>

                {/* Module Cards */}
                <h2 className="mb-4 mt-9 text-lg font-semibold">
                  Campus Modules
                </h2>

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                  <ModuleCard
                    title="Hall Booking"
                    description="View halls, check availability, submit booking requests and manage approvals."
                    icon={<CalendarDays size={26} />}
                    color="blue"
                    onClick={() => setActivePage('Hall Booking')}
                  />

                  <ModuleCard
                    title="Gate Pass Management"
                    description="Manage student gate passes, approvals, QR verification and campus exit tracking."
                    icon={<DoorOpen size={26} />}
                    color="violet"
                    onClick={() => setActivePage('Gate Pass')}
                  />
                </div>

                {/* Recent Activity */}
                <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
                  <h2 className="mb-4 font-semibold">Recent Activity</h2>

                  <div className="space-y-4">
                    <ActivityItem
                      title="Hall booking module"
                      description="Booking management will appear here."
                    />
                    <ActivityItem
                      title="Gate pass module"
                      description="Gate pass requests will appear here."
                    />
          <ActivityItem
                      title="Campus notifications"
                      description="Notifications will appear here."
                    />
                  </div>
                </div>
              </>
            )
          )}

            {activePage === 'Hall Booking' && (
  <HallBookingPage role={currentRole} />
)}
            {activePage === 'Gate Pass' && (
  <GatePassPage role={currentRole} />
)}

          </div>
        </main>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  description,
  icon,
}: {
  title: string
  value: string
  description: string
  icon: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
          {icon}
        </div>
      </div>
      <h3 className="mt-4 text-3xl font-bold">{value}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  )
}

function ModuleCard({
  title,
  description,
  icon,
  color,
  onClick,
}: {
  title: string
  description: string
  icon: React.ReactNode
  color: 'blue' | 'violet'
  onClick: () => void
}) {
  const colorClasses =
    color === 'blue'
      ? 'bg-blue-50 text-blue-600'
      : 'bg-violet-50 text-violet-600'

  return (
    <button
      onClick={onClick}
      className="rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-start justify-between">
        <div className={`rounded-xl p-3 ${colorClasses}`}>
          {icon}
        </div>
        <ArrowRight size={20} className="text-slate-400" />
      </div>

      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
    </button>
  )
}

function ActivityItem({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="flex items-start gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
      <div className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-500" />
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
    </div>
  )
}

function ModulePlaceholder({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-slate-500">{description}</p>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <Building2 size={28} />
        </div>

        <h2 className="mt-4 text-lg font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-slate-500">
          This module is under development.
        </p>
      </div>
    </div>
  )
}

function CampusAdminDashboard() {
  return (
    <div className="space-y-6">

      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold">
          Campus Administrator Dashboard 👋
        </h1>
        <p className="mt-1 text-slate-500">
          Monitor hall bookings, gate passes and campus users.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <StatCard
          title="Available Halls"
          value="08"
          description="Halls available on campus"
          icon={<Building2 size={22} />}
        />

        <StatCard
          title="Booking Requests"
          value="12"
          description="Hall requests received"
          icon={<CalendarDays size={22} />}
        />

        <StatCard
          title="Pending Gate Passes"
          value="06"
          description="Awaiting final approval"
          icon={<Clock size={22} />}
        />

        <StatCard
          title="Approved Gate Passes"
          value="18"
          description="Fully approved passes"
          icon={<CheckCircle2 size={22} />}
        />
      </div>

      {/* Hall Booking Monitoring */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold">
          Hall Booking Monitoring
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Monitor hall booking requests and usage.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-xl bg-blue-50 p-5">
            <p className="text-sm text-blue-700">Total Halls Booked</p>
            <p className="mt-2 text-3xl font-bold text-blue-900">05</p>
          </div>

          <div className="rounded-xl bg-purple-50 p-5">
            <p className="text-sm text-purple-700">Total Booking Requests</p>
            <p className="mt-2 text-3xl font-bold text-purple-900">12</p>
          </div>
        </div>

        <h3 className="mt-7 mb-3 font-semibold">
          Faculty / Staff Booking Requests
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-3">Faculty Name</th>
                <th className="px-4 py-3">Hall</th>
                <th className="px-4 py-3">Event</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="px-4 py-3">Sample Faculty 1</td>
                <td className="px-4 py-3">Seminar Hall A</td>
                <td className="px-4 py-3">Workshop</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs text-yellow-700">
                    Pending
                  </span>
                </td>
              </tr>

              <tr className="border-b">
                <td className="px-4 py-3">Sample Faculty 2</td>
                <td className="px-4 py-3">Auditorium</td>
                <td className="px-4 py-3">Department Event</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                    Approved
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Gate Pass Monitoring */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold">
          Gate Pass Monitoring
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Monitor pending requests and students with fully approved gate passes.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-xl bg-orange-50 p-5">
            <p className="text-sm text-orange-700">Pending Gate Passes</p>
            <p className="mt-2 text-3xl font-bold text-orange-900">06</p>
          </div>

          <div className="rounded-xl bg-green-50 p-5">
            <p className="text-sm text-green-700">Fully Approved</p>
            <p className="mt-2 text-3xl font-bold text-green-900">18</p>
          </div>
        </div>

        <h3 className="mt-7 mb-3 font-semibold">
          Students with Approved Gate Passes
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-3">Student Name</th>
                <th className="px-4 py-3">Register Number</th>
                <th className="px-4 py-3">Destination</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="px-4 py-3">Sample Student 1</td>
                <td className="px-4 py-3">STU001</td>
                <td className="px-4 py-3">City</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                    Approved
                  </span>
                </td>
              </tr>

              <tr className="border-b">
                <td className="px-4 py-3">Sample Student 2</td>
                <td className="px-4 py-3">STU002</td>
                <td className="px-4 py-3">Hospital</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                    Approved
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Campus Users */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold">
          Campus Users
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Overview of users in the campus system.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-xl bg-blue-50 p-5">
            <p className="text-sm text-blue-700">Faculty / Staff</p>
            <p className="mt-2 text-3xl font-bold text-blue-900">25</p>
          </div>

          <div className="rounded-xl bg-violet-50 p-5">
            <p className="text-sm text-violet-700">Security Personnel</p>
            <p className="mt-2 text-3xl font-bold text-violet-900">08</p>
          </div>

          <div className="rounded-xl bg-green-50 p-5">
            <p className="text-sm text-green-700">Students</p>
            <p className="mt-2 text-3xl font-bold text-green-900">450</p>
          </div>
        </div>
      </div>

    </div>
  )
}

function FacultyDashboard() {
 const [facultyBookings, setFacultyBookings] = useState<any[]>(() => {
  const saved = localStorage.getItem('campusflow_hall_bookings')
  return saved ? JSON.parse(saved) : []
})

useEffect(() => {
  const refreshBookings = () => {
    const saved = localStorage.getItem('campusflow_hall_bookings')
    setFacultyBookings(saved ? JSON.parse(saved) : [])
  }

  window.addEventListener('storage', refreshBookings)
  window.addEventListener('hallBookingsUpdated', refreshBookings)

  return () => {
    window.removeEventListener('storage', refreshBookings)
    window.removeEventListener('hallBookingsUpdated', refreshBookings)
  }
}, [])

const [facultyGatePasses, setFacultyGatePasses] = useState<any[]>(() => {
  const saved = localStorage.getItem('campusflow_gate_passes')
  return saved ? JSON.parse(saved) : []
})

useEffect(() => {
  const refreshGatePasses = () => {
    const saved = localStorage.getItem('campusflow_gate_passes')
    setFacultyGatePasses(saved ? JSON.parse(saved) : [])
  }

  window.addEventListener('storage', refreshGatePasses)
  window.addEventListener('gatePassesUpdated', refreshGatePasses)

  return () => {
    window.removeEventListener('storage', refreshGatePasses)
    window.removeEventListener('gatePassesUpdated', refreshGatePasses)
  }
}, [])

const pendingGatePasses = facultyGatePasses.filter(
  (pass) => pass.status === 'Pending',
).length

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-sm">
  <h1 className="text-2xl font-bold">
    Faculty Dashboard 👋
  </h1>
  <p className="mt-2 text-sm text-indigo-100">
    Manage hall bookings and student gate pass approvals.
  </p>
</div>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {/* My Hall Bookings Stat */}
<div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
  <div className="flex items-center justify-between">
    <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
      <CalendarDays size={22} />
    </div>

    <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700">
      Hall Booking
    </span>
  </div>

  <h3 className="mt-4 text-sm font-medium text-slate-500">
    My Hall Bookings
  </h3>

  <p className="mt-2 text-3xl font-bold text-slate-800">
    {facultyBookings.length}
  </p>

  <p className="mt-1 text-sm text-slate-400">
    Total booking requests submitted
  </p>
</div>

     
        {/* Pending Gate Passes */}
        <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-2xl">
            🚪
          </div>
          <h3 className="text-sm font-medium text-slate-500">
            Pending Gate Passes
          </h3>
          <p className="mt-2 text-3xl font-bold text-slate-800">
  {pendingGatePasses}
</p>
          <p className="mt-1 text-sm text-slate-400">
            Awaiting your review
          </p>
        </div>


      </div>

      {/* Main Sections */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

       

    {/* Gate Pass Approvals */}
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
  <h2 className="text-lg font-semibold text-slate-800">
    Gate Pass Approvals
  </h2>

  <p className="mt-2 text-sm text-slate-500">
    Review student gate pass requests and approve or reject them.
  </p>

  <div className="mt-5 max-h-[420px] space-y-3 overflow-y-auto pr-2">
    {facultyGatePasses.filter((pass) => pass.status === 'Pending').length === 0 ? (
      <div className="rounded-xl bg-orange-50 p-4 text-sm text-orange-700">
        No pending gate pass requests currently.
      </div>
    ) : (
      facultyGatePasses
        .filter((pass) => pass.status === 'Pending')
        .map((pass) => (
          <div
            key={pass.id}
            className="rounded-xl border border-orange-100 bg-orange-50/50 p-4"
          >
            <p className="font-semibold text-slate-800">
              {pass.student}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Register No: {pass.registerNo}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Destination: {pass.destination}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Date: {pass.date}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Departure: {pass.departure} | Return: {pass.returnTime}
            </p>

            <p className="mt-2 text-sm text-slate-600">
              Reason: {pass.reason}
            </p>

            <span className="mt-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
              Pending
            </span>
          </div>
        ))
    )}
  </div>
</div>

       {/* My Hall Bookings */}
  <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
  <div className="flex items-center justify-between">
    <div>
      <h2 className="text-lg font-semibold text-slate-800">
        My Hall Bookings
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        View your booking requests and approval status.
      </p>
    </div>

    <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
      <CalendarDays size={22} />
    </div>
  </div>

  <div className="mt-5 space-y-3">
    {facultyBookings.length === 0 ? (
      <div className="rounded-xl bg-purple-50 p-4 text-sm text-purple-700">
        No hall booking requests found.
      </div>
    ) : (
      facultyBookings.map((booking) => (
        <div
          key={booking.id}
          className="rounded-xl border border-slate-200 p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold text-slate-800">
                {booking.eventName}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {booking.hall}
              </p>

              <p className="mt-2 text-sm text-slate-500">
                📅 {booking.date}
              </p>

              {booking.startTime && booking.endTime && (
                <p className="mt-1 text-sm text-slate-500">
                  🕒 {booking.startTime} – {booking.endTime}
                </p>
              )}
            </div>

            <span
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                booking.status === 'Approved'
                  ? 'bg-green-100 text-green-700'
                  : booking.status === 'Rejected'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              {booking.status}
            </span>
          </div>
        </div>
      ))
    )}
  </div>
</div>

       

      </div>
    </div>
  )
}
export default App