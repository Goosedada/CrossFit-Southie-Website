import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '@/components/Footer'
import { ALL_TIMES, CLASS_TYPES, DAYS, WEEK, shortTime, toMinutes, type ClassType } from '@/data/schedule'

const heading = { fontFamily: "'Space Grotesk', sans-serif" }
const body = { color: 'rgba(220, 226, 247, 0.8)' }
const BOOK = 'https://crossfitsouthie.sites.zenplanner.com/calendar.cfm'

const Chip = ({ type, long = false }: { type: ClassType; long?: boolean }) => {
  const c = CLASS_TYPES[type]
  return (
    <Link to={c.to} className="block rounded px-2 py-1 text-xs font-bold text-white leading-tight hover:opacity-90" style={{ backgroundColor: c.color }}>
      {long ? c.label : c.short}
    </Link>
  )
}

export const SchedulePage = () => {
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }, 0)
  }, [])

  return (
    <div className="font-sans pt-20">
      <section className="py-10 px-4 md:px-8" style={{ backgroundColor: '#0c1322' }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white" style={heading}>Weekly Schedule</h1>
          <p className="text-lg mb-6 max-w-3xl" style={body}>
            Our regular week of classes. Holiday hours and special events can change the schedule, so check the live calendar when you book.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <a href={BOOK} className="px-8 py-4 font-bold tracking-wide text-center text-white" style={{ backgroundColor: '#dc2626' }}>BOOK A CLASS</a>
            <a href="https://crossfitsouthie.sites.zenplanner.com/freeTrial.cfm" className="px-8 py-4 border-2 font-bold tracking-wide text-center text-white" style={{ borderColor: 'white' }}>TRY A FREE CLASS</a>
          </div>

          <div className="flex flex-wrap gap-2 mb-6" aria-label="Class types">
            {(Object.keys(CLASS_TYPES) as ClassType[]).map((t) => (
              <span key={t} className="inline-block"><Chip type={t} long /></span>
            ))}
          </div>

          {/* Week grid on larger screens */}
          <div className="hidden lg:block overflow-hidden rounded-lg border" style={{ borderColor: '#232a3a' }}>
            <table className="w-full table-fixed text-sm">
              <thead>
                <tr style={{ backgroundColor: '#191f2f' }}>
                  <th className="w-20 p-3 text-left text-white" style={heading}>Time</th>
                  {DAYS.map((d) => (
                    <th key={d} className="p-3 text-left text-white" style={heading}>{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ALL_TIMES.map((time, i) => (
                  <tr key={time} style={{ backgroundColor: i % 2 ? '#111827' : '#0c1322' }}>
                    <td className="p-2 align-top font-bold text-white whitespace-nowrap">{shortTime(time)}</td>
                    {DAYS.map((d) => (
                      <td key={d} className="p-1.5 align-top">
                        <div className="space-y-1">
                          {WEEK[d].filter((c) => c.time === time).map((c) => <Chip key={c.type} type={c.type} />)}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Day by day on phones and tablets */}
          <div className="lg:hidden grid sm:grid-cols-2 gap-4">
            {DAYS.map((d) => (
              <div key={d} className="rounded-lg p-4" style={{ backgroundColor: '#191f2f' }}>
                <h2 className="text-xl font-bold text-white mb-3" style={heading}>{d}</h2>
                <ul className="space-y-2">
                  {[...WEEK[d]].sort((a, b) => toMinutes(a.time) - toMinutes(b.time)).map((c) => (
                    <li key={c.time + c.type} className="flex items-center gap-3">
                      <span className="w-14 shrink-0 font-bold text-white">{shortTime(c.time)}</span>
                      <span className="flex-1"><Chip type={c.type} long /></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6 text-lg" style={body}>
            <p><strong className="text-white">Open gym:</strong> available all day during staffed hours with unlimited CrossFit memberships. Space is limited from 6-7am and 5-7pm on weekdays and 8-10am on Saturdays, and classes always take priority. 24-hour access is a $10 monthly add-on.</p>
            <p><strong className="text-white">Staffed hours:</strong> Monday to Thursday 5am to 8pm, Friday 5am to 7pm, Saturday 7am to 1pm, Sunday 9am to 12pm.</p>
            <p><strong className="text-white">New here?</strong> Your first class is free. Can't make any of the free trial times? Email <a href="mailto:info@crossfitsouthie.com" className="underline" style={{ color: '#dc2626' }}>info@crossfitsouthie.com</a> and we can set up a one-on-one intro.</p>
            <p><strong className="text-white">Pricing:</strong> STRIVE ONLY from $119 a month, CROSSFIT + STRIVE from $149 a month. <Link to="/pricing/" className="underline" style={{ color: '#dc2626' }}>See all pricing</Link></p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
