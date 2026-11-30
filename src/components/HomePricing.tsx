import { Link } from 'react-router-dom'

const heading = { fontFamily: "'Space Grotesk', sans-serif" }

const PLANS = [
  {
    name: 'STRIVE ONLY',
    from: '$119',
    note: 'HIIT, Strength & Conditioning and HYROX classes',
    rows: ['2x per week: $119/month', '3x per week: $149/month', 'Unlimited: $175/month'],
  },
  {
    name: 'CROSSFIT + STRIVE',
    from: '$149',
    note: 'CrossFit classes plus every STRIVE class',
    rows: ['2x per week: $149/month', '3x per week: $199/month', 'Unlimited: $249/month'],
    featured: true,
  },
  {
    name: 'TRY IT OUT',
    from: 'Free',
    note: 'Your first class is on us',
    rows: ['Drop-in class: $30', 'Class packs from $99', 'Week pass for visitors: $75'],
  },
]

export const HomePricing = () => (
  <section className="py-16 px-4 md:px-8" style={{ backgroundColor: '#0c1322' }}>
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-3" style={heading}>PRICING</h2>
      <p className="mb-8 text-base md:text-lg" style={{ color: 'rgba(220, 226, 247, 0.6)' }}>
        Monthly memberships you can cancel any time.
      </p>
      <div className="grid md:grid-cols-3 gap-4 md:gap-6">
        {PLANS.map((p) => (
          <div key={p.name} className="rounded-xl p-6 flex flex-col" style={{ backgroundColor: '#191f2f', border: p.featured ? '2px solid #dc2626' : '2px solid transparent' }}>
            <h3 className="text-xl font-black text-white tracking-tight" style={heading}>{p.name}</h3>
            <p className="text-sm mb-4" style={{ color: 'rgba(220, 226, 247, 0.6)' }}>{p.note}</p>
            <p className="mb-4 text-white">
              {p.from !== 'Free' && <span className="text-sm mr-1" style={{ color: 'rgba(220, 226, 247, 0.6)' }}>from</span>}
              <span className="text-4xl font-black" style={heading}>{p.from}</span>
              {p.from !== 'Free' && <span className="text-sm" style={{ color: 'rgba(220, 226, 247, 0.6)' }}>/month</span>}
            </p>
            <ul className="space-y-2 text-sm" style={{ color: 'rgba(220, 226, 247, 0.8)' }}>
              {p.rows.map((r) => (
                <li key={r} className="flex items-start"><span className="mr-2" style={{ color: '#dc2626' }}>•</span>{r}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <Link to="/pricing/" className="px-8 py-4 font-bold tracking-wide text-center text-white" style={{ backgroundColor: '#dc2626' }}>SEE ALL PRICING</Link>
        <a href="https://crossfitsouthie.sites.zenplanner.com/freeTrial.cfm" className="px-8 py-4 border-2 font-bold tracking-wide text-center text-white" style={{ borderColor: 'white' }}>TRY A FREE CLASS</a>
      </div>
    </div>
  </section>
)
