
import { useState } from 'react'
import RosterCalendar from './RosterCalendar'
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Building2,
  ClipboardList,
  Settings,
  Bell,
  Search,
  ChevronDown,
  Menu,
} from 'lucide-react'

const initialEmployees = [
  { id: 'EMP001', name: 'Aarav Sharma', role: 'Team Lead', pod: 'Pod A', status: 'Available' },
  { id: 'EMP002', name: 'Priya Patel', role: 'Senior Associate', pod: 'Pod A', status: 'Available' },
  { id: 'EMP003', name: 'Rohan Mehta', role: 'Associate', pod: 'Pod B', status: 'On Leave' },
  { id: 'EMP004', name: 'Ananya Singh', role: 'Senior Associate', pod: 'Pod B', status: 'Available' },
  { id: 'EMP005', name: 'Kabir Shah', role: 'Associate', pod: 'Pod C', status: 'Available' },
]

const navigation = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Employees', icon: Users },
  { label: 'Roster Calendar', icon: CalendarDays },
  { label: 'Brands & Processes', icon: Building2 },
  { label: 'Assignments', icon: ClipboardList },
  { label: 'Settings', icon: Settings },
]

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const [employees, setEmployees] = useState(initialEmployees)
  const [brands, setBrands] = useState([
  {
    id: 1,
    name: 'Amazon',
    processes: ['Email Support', 'Chat Support'],
  },
  {
    id: 2,
    name: 'Flipkart',
    processes: ['Customer Support', 'Order Management'],
  },
  {
    id: 3,
    name: 'Myntra',
    processes: ['Chat Support', 'Returns'],
  },
])
  const [showForm, setShowForm] = useState(false)

  const [formData, setFormData] = useState({
  name: '',
  id: '',
  role: '',
  pod: '',
  status: 'Available',
  })

  const [editingId, setEditingId] = useState(null)

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.id} ${employee.pod}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )
  const handleAddEmployee = (event) => {
  event.preventDefault()

  if (!formData.name || !formData.id || !formData.role || !formData.pod) {
    alert('Please fill in all employee details.')
    return
  }

  const alreadyExists = employees.some(
    (employee) => employee.id === formData.id
  )

  if (alreadyExists) {
    alert('Employee ID already exists.')
    return
  }

  setEmployees([...employees, formData])

  setFormData({
    name: '',
    id: '',
    role: '',
    pod: '',
    status: 'Available',
  })
}

const handleEditEmployee = (event) => {
  event.preventDefault()

  if (!formData.name || !formData.role || !formData.pod) {
    alert('Please fill in all employee details.')
    return
  }

  setEmployees(
    employees.map((employee) =>
      employee.id === editingId
        ? { ...formData, id: editingId }
        : employee
    )
  )

  setEditingId(null)
  setShowForm(false)

  setFormData({
    name: '',
    id: '',
    role: '',
    pod: '',
    status: 'Available',
  })
}

const handleDeleteEmployee = (id) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this employee?'
  )

  if (confirmDelete) {
    setEmployees(
      employees.filter((employee) => employee.id !== id)
    )
  }
}

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-5 md:block">
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-indigo-600">RosterFlow</h1>
            <p className="mt-1 text-xs text-slate-500">Smart Roster Management</p>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = activePage === item.label

              return (
                <button
                  key={item.label}
                  onClick={() => setActivePage(item.label)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="mt-12 rounded-xl bg-indigo-50 p-4">
            <p className="text-sm font-semibold text-indigo-800">Roster reminder</p>
            <p className="mt-2 text-xs leading-5 text-indigo-600">
              Review employee availability before generating the next monthly roster.
            </p>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-8">
            <div className="flex items-center gap-3">
              <button
                className="rounded-lg p-2 hover:bg-slate-100 md:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <Menu size={21} />
              </button>
              <div>
                <h2 className="text-lg font-semibold">{activePage}</h2>
                <p className="text-xs text-slate-500">Welcome to your workspace</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative rounded-full p-2 hover:bg-slate-100">
                <Bell size={20} />
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
              </button>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
                  AD
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold">Admin</p>
                  <p className="text-xs text-slate-500">Administrator</p>
                </div>
                <ChevronDown size={16} className="text-slate-400" />
              </div>
            </div>
          </header>

          {menuOpen && (
            <div className="border-b border-slate-200 bg-white p-3 md:hidden">
              {navigation.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    setActivePage(item.label)
                    setMenuOpen(false)
                  }}
                  className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-100"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          <section className="p-5 md:p-8">
            {activePage === 'Brands & Processes' && (
            <div>
              <div className="mb-7">
                <h2 className="text-2xl font-bold">Brands & Processes</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Manage brands and their operational processes.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {brands.map((brand) => (
                  <div
                    key={brand.id}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <h3 className="text-lg font-semibold">{brand.name}</h3>
                    <p className="mt-2 text-sm text-slate-500">
                      {brand.processes.length} processes
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {brand.processes.map((process) => (
                        <span
                          key={process}
                          className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                        >
                          {process}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              </div>
            )}
              {activePage === 'Roster Calendar' && <RosterCalendar />}

              {activePage === 'Dashboard' && (
                <>
              <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                <h2 className="text-2xl font-bold">Dashboard Overview</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Monitor your workforce and roster operations.
                </p>
              </div>
            
              <button
                onClick={() => setActivePage('Roster Calendar')}
                className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                View Roster
              </button>
            </div>
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: 'Total Employees', value: '30', detail: 'Workforce members', icon: Users },
                { title: 'Active Brands', value: '08', detail: 'Brands configured', icon: Building2 },
                { title: 'Processes', value: '12', detail: 'Operational processes', icon: ClipboardList },
                { title: 'Roster Coverage', value: '94%', detail: 'Sample dashboard figure', icon: CalendarDays },
              ].map((card) => {
                const Icon = card.icon

                return (
                  <div key={card.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm text-slate-500">{card.title}</p>
                      <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                        <Icon size={20} />
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold">{card.value}</h3>
                    <p className="mt-2 text-xs text-slate-500">{card.detail}</p>
                  </div>
                )
              })}
            </div>

            <div className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Workforce Overview</h3>
                    <p className="mt-1 text-xs text-slate-500">Employee availability snapshot</p>
                  </div>
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    Live preview
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-lg bg-green-50 p-4">
                    <p className="text-2xl font-bold text-green-700">26</p>
                    <p className="mt-1 text-xs text-green-700">Available</p>
                  </div>
                  <div className="rounded-lg bg-amber-50 p-4">
                    <p className="text-2xl font-bold text-amber-700">03</p>
                    <p className="mt-1 text-xs text-amber-700">On Leave</p>
                  </div>
                  <div className="rounded-lg bg-blue-50 p-4">
                    <p className="text-2xl font-bold text-blue-700">01</p>
                    <p className="mt-1 text-xs text-blue-700">Weekly Off</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold">Roster Health</h3>
                <p className="mt-1 text-xs text-slate-500">Sample coverage status</p>
                <div className="my-5">
                  <div className="mb-2 flex justify-between text-sm">
                    <span>Coverage</span>
                    <span className="font-semibold">94%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[94%] rounded-full bg-indigo-600" />
                  </div>
                </div>
                <p className="text-xs leading-5 text-slate-500">
                  Coverage figures are sample data. Actual coverage will be calculated from roster assignments.
                </p>
              </div>
            </div>

            </>
            )}

            {(activePage === 'Dashboard' || activePage === 'Employees') && (
            <div className="rounded-xl border border-slate-200 bg-white">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold">Employee Directory</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Manage employees in the system
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
                  <Search size={16} className="text-slate-400" />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search employees..."
                    className="w-full text-sm outline-none sm:w-48"
                  />
                </div>

                <button
                  onClick={() => {
                    setEditingId(null)
                    setFormData({
                      name: '',
                      id: '',
                      role: '',
                      pod: '',
                      status: 'Available',
                    })
                    setShowForm(true)
                  }}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  + Add Employee
                </button>
              </div>
            </div>

            {showForm && (
              <form
                onSubmit={editingId ? handleEditEmployee : handleAddEmployee}
                className="grid grid-cols-1 gap-4 border-b border-slate-200 bg-slate-50 p-5 sm:grid-cols-2"
              >
                <input
                  placeholder="Employee Name"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({ ...formData, name: event.target.value })
                  }
                  className="rounded-lg border border-slate-200 bg-white p-3 text-sm"
                />

                <input
                  placeholder="Employee ID (e.g. EMP006)"
                  value={formData.id}
                  onChange={(event) =>
                    setFormData({ ...formData, id: event.target.value })
                  }
                  className="rounded-lg border border-slate-200 bg-white p-3 text-sm"
                />

                <input
                  placeholder="Role"
                  value={formData.role}
                  onChange={(event) =>
                    setFormData({ ...formData, role: event.target.value })
                  }
                  className="rounded-lg border border-slate-200 bg-white p-3 text-sm"
                />

                <input
                  placeholder="Pod (e.g. Pod A)"
                  value={formData.pod}
                  onChange={(event) =>
                    setFormData({ ...formData, pod: event.target.value })
                  }
                  className="rounded-lg border border-slate-200 bg-white p-3 text-sm"
                />

                <select
                  value={formData.status}
                  onChange={(event) =>
                    setFormData({ ...formData, status: event.target.value })
                  }
                  className="rounded-lg border border-slate-200 bg-white p-3 text-sm"
                >
                  <option value="Available">Available</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Weekly Off">Weekly Off</option>
                </select>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white"
                  >
                    {editingId ? 'Update Employee' : 'Save Employee'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                    setFormData({
                      name: '',
                      id: '',
                      role: '',
                      pod: '',
                      status: 'Available',
                    })
                  }}
                    className="rounded-lg border border-slate-300 px-5 py-2 text-sm"
                   >
                   Cancel
                    </button>
                </div>
              </form>
            )}


              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-3">Employee</th>
                      <th className="px-5 py-3">Employee ID</th>
                      <th className="px-5 py-3">Role</th>
                      <th className="px-5 py-3">Pod</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmployees.map((employee) => (
                      <tr key={employee.id} className="border-t border-slate-100">
                        <td className="px-5 py-4 font-medium">{employee.name}</td>
                        <td className="px-5 py-4 text-slate-500">{employee.id}</td>
                        <td className="px-5 py-4 text-slate-500">{employee.role}</td>
                        <td className="px-5 py-4 text-slate-500">{employee.pod}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                            employee.status === 'Available'
                              ? 'bg-green-50 text-green-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}>
                            {employee.status}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setFormData({ ...employee })
                                setEditingId(employee.id)
                                setShowForm(true)
                              }}
                              className="rounded-md bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => handleDeleteEmployee(employee.id)}
                              className="rounded-md bg-red-50 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredEmployees.length === 0 && (
                      <tr>
                        <td colSpan="6" className="px-5 py-8 text-center text-slate-500">
                          No employees found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
