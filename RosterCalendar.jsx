import { useState } from 'react'
import { ChevronLeft, ChevronRight, WandSparkles } from 'lucide-react'

function RosterCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [rosterGenerated, setRosterGenerated] = useState(false)
  const [employeeUnavailable, setEmployeeUnavailable] = useState(false)

  const monthName = currentDate.toLocaleString('default', {
    month: 'long',
    year: 'numeric',
  })
  const generateStatus = (year, month, day) => {
  const date = new Date(year, month, day)
  return date.getDay() === 0 ? 'Off' : 'Working'
  }
  const changeMonth = (direction) => {
    setCurrentDate((previousDate) => {
      const newDate = new Date(previousDate)
      newDate.setMonth(newDate.getMonth() + direction)
      return newDate
    })
  }

  return (
    <div className="p-5 md:p-8">
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-slate-800">
          Roster Calendar
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          View and manage monthly employee schedules.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => changeMonth(-1)}
            className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100"
          >
            <ChevronLeft size={18} />
          </button>

          <h3 className="min-w-40 text-lg font-semibold text-slate-800">
            {monthName}
          </h3>

          <button
            onClick={() => changeMonth(1)}
            className="rounded-lg border border-slate-200 p-2 hover:bg-slate-100"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <button
            onClick={() => setRosterGenerated(true)}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <WandSparkles size={17} />
          Generate Roster
        </button>
        {rosterGenerated && (
        <p className="text-sm font-medium text-green-600">
          Roster generated successfully!
         </p>
        )}
      </div>
        {rosterGenerated && (
        <div className="mb-5 rounded-lg border border-yellow-200 bg-yellow-50 p-4">
            <p className="font-semibold text-yellow-800">
            Roster generated with basic Sunday-off rules.
            </p>
            <p className="mt-1 text-sm text-yellow-700">
            Review employee availability and staffing coverage before publishing.
            </p>
        </div>
        )}
        {rosterGenerated && (
        <button
            onClick={() => setEmployeeUnavailable(!employeeUnavailable)}
            className="mb-4 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
            {employeeUnavailable
            ? 'Restore Rahul Sharma'
            : 'Simulate Rahul Sharma Unavailable'}
        </button>
        )}
      {/* Employee Schedule Grid */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[900px] border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50">
              <th className="sticky left-0 z-10 border-b border-r border-slate-200 bg-slate-50 p-4 text-left">
                Employee
              </th>

              {Array.from(
                {
                  length: new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth() + 1,
                    0
                  ).getDate(),
                },
                (_, index) => (
                  <th
                    key={index}
                    className="border-b border-slate-200 p-3 text-center text-slate-500"
                  >
                    {index + 1}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
                {[
                    { id: 1, name: 'Rahul Sharma', role: 'Team Lead' },
                    { id: 2, name: 'Priya Patel', role: 'Customer Support' },
                    { id: 3, name: 'Amit Verma', role: 'Customer Support' },
                    { id: 4, name: 'Sneha Singh', role: 'Quality Analyst' },
                    { id: 5, name: 'Neha Gupta', role: 'Customer Support' },
                ].map((employee) => (
                    <tr key={employee.id} className="hover:bg-slate-50">
                    <td className="sticky left-0 z-10 border-r border-b border-slate-200 bg-white p-4">
                        <div className="font-medium text-slate-800">
                        {employee.name}
                        </div>
                        <div className="mt-1 text-xs text-slate-500">
                        {employee.role}
                        </div>
                    </td>

                    {Array.from(
                        {
                        length: new Date(
                            currentDate.getFullYear(),
                            currentDate.getMonth() + 1,
                            0
                        ).getDate(),
                        },
                        (_, index) => (
                        <td
                            key={index}
                            className="border-b border-slate-100 p-3 text-center"
                        >
                            {rosterGenerated ? (
                                employeeUnavailable && employee.id === 1 && index === 1 ? (
                                    <span className="rounded-md bg-red-100 px-2 py-1 text-xs font-medium text-red-700">
                                    Unavailable
                                    </span>
                                ) : (
                                    <span className={`rounded-md px-2 py-1 text-xs font-medium ${
                                    generateStatus(
                                        currentDate.getFullYear(),
                                        currentDate.getMonth(),
                                        index + 1
                                    ) === 'Off'
                                        ? 'bg-yellow-100 text-yellow-700'
                                        : 'bg-green-100 text-green-700'
                                    }`}>
                                    {generateStatus(
                                        currentDate.getFullYear(),
                                        currentDate.getMonth(),
                                        index + 1
                                    )}
                                    </span>
                                )
                                ) : (
                                <span className="text-slate-300">—</span>
                                )}
                        </td>
                        )
                    )}
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  )
}

export default RosterCalendar