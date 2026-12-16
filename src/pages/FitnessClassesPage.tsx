import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '@/components/Footer'

// Class times are copied from the Zen Planner calendar. Update them here when the schedule changes.
const CLASSES = [
  {
    name: 'CrossFit',
    to: '/programs/crossfit/',
    text: 'Coached strength and conditioning with barbells, bodyweight movements and cardio. Every workout scales to you.',
    times: ['Monday to Thursday: 5, 6, 7, 8 and 11am, 4, 5, 6 and 7pm', 'Friday: 5, 6, 7, 8, 9:30 and 11am, 4, 5 and 6pm', 'Saturday: every hour from 7am to 12pm', 'Sunday: 9 and 10am'],
  },
  {
    name: 'STRIVE HIIT',
    to: '/programs/strive/hiit/',
    text: 'Fast-paced interval training with bikes, rowers, kettlebells, dumbbells and bodyweight moves.',
    times: ['Tuesday: 6am', 'Sunday: 11am'],
  },
  {
    name: 'STRIVE Strength & Conditioning',
    to: '/programs/strive/ssc/',
    text: 'Group strength training paired with conditioning, using basic barbell lifts only.',
    times: ['Monday, Wednesday and Friday: 6am'],
  },
  {
    name: 'STRIVE HYROX',
    to: '/programs/strive/hyrox/',
    text: 'Running plus functional strength in a race format, for HYROX racers and anyone who wants more endurance.',
    times: ['Tuesday and Wednesday: 6pm', 'Thursday: 6am and 6pm'],
  },
  {
    name: 'CrossFit Fundamentals',
    to: '/programs/fundamentals/',
    text: 'A monthly small-group course for beginners who want to learn the movements before joining CrossFit classes.',
    times: ['Tuesday and Thursday: 7pm, except holidays'],
  },
]

const PRICES = [
  'CROSSFIT + STRIVE: from $149 a month',
  'STRIVE ONLY: $119 a month for 2 classes a week, $149 for 3, $175 unlimited',
  'CrossFit Fundamentals: $99 for the month',
  'Single drop-in class: $30',
]

const FAQS = [
  ['What fitness classes do you offer in South Boston?', 'CrossFit, STRIVE HIIT, STRIVE Strength & Conditioning, STRIVE HYROX and CrossFit Fundamentals.'],
  ['Which class is best for a beginner?', 'All levels are welcome and every class scales to you. STRIVE classes have no high-skill gymnastics, and only Strength & Conditioning uses barbells, for basic lifts. If you want to learn CrossFit step by step, start with Fundamentals.'],
  ['Can I try a class first?', 'Yes. Your first class is a free intro session. Arrive 5 to 10 minutes early, wear workout gear and bring a water bottle.'],
]

const heading = { fontFamily: "'Space Grotesk', sans-serif" }
const body = { color: 'rgba(220, 226, 247, 0.8)' }
const link = { color: '#dc2626' }

export const FitnessClassesPage = () => {
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }, 0)
  }, [])

  return (
    <div className="font-sans pt-20">
      <article className="py-8 px-6 md:px-8" style={{ backgroundColor: '#0c1322' }}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 text-white" style={heading}>
            Group Fitness Classes in South Boston
          </h1>
          <p className="text-lg mb-8" style={body}>
            CrossFit Southie runs coached group fitness classes in a 10,000 sq ft gym at 383 Dorchester Ave Front. Pick the style that suits you, from interval training and strength work to HYROX and CrossFit.
          </p>
          <img src="/imgs/community3.jpg" alt="CrossFit Southie members together at the gym in South Boston" decoding="async" className="w-full aspect-[4/3] object-cover rounded-lg mb-8" />
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a href="https://crossfitsouthie.sites.zenplanner.com/freeTrial.cfm" className="px-8 py-4 font-bold tracking-wide text-center text-white" style={{ backgroundColor: '#dc2626' }}>
              TRY A FREE CLASS
            </a>
            <a href="https://crossfitsouthie.sites.zenplanner.com/calendar.cfm" className="px-8 py-4 border-2 font-bold tracking-wide text-center text-white" style={{ borderColor: 'white' }}>
              LIVE SCHEDULE
            </a>
          </div>

          {CLASSES.map((c) => (
            <section key={c.name} className="mb-10">
              <h2 className="text-2xl font-bold mb-2 text-white" style={heading}>{c.name}</h2>
              <p className="text-lg mb-3" style={body}>{c.text}</p>
              <ul className="list-disc pl-6 space-y-1 text-lg mb-2" style={body}>
                {c.times.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <Link to={c.to} className="inline-block font-bold underline" style={link}>About {c.name}</Link>
            </section>
          ))}
          <p className="mb-10 italic" style={body}>Regular weekly times. Holidays and cancellations show on the live schedule.</p>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-3 text-white" style={heading}>Class prices</h2>
            <ul className="list-disc pl-6 space-y-1 text-lg mb-2" style={body}>
              {PRICES.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <Link to="/pricing/" className="inline-block font-bold underline" style={link}>See all pricing</Link>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-3 text-white" style={heading}>Want one-on-one help?</h2>
            <p className="text-lg mb-2" style={body}>We also offer personal training and nutrition coaching.</p>
            <Link to="/programs/personal-training/" className="inline-block font-bold underline mr-6" style={link}>Personal training</Link>
            <Link to="/programs/nutrition-coaching/" className="inline-block font-bold underline" style={link}>Nutrition coaching</Link>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-white" style={heading}>Common questions</h2>
            {FAQS.map(([q, a]) => (
              <div key={q} className="mb-5">
                <h3 className="text-lg font-bold mb-1 text-white">{q}</h3>
                <p className="text-lg" style={body}>{a}</p>
              </div>
            ))}
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3 text-white" style={heading}>Visit our South Boston gym</h2>
            <p className="text-lg mb-2" style={body}>383 Dorchester Ave Front, with two large shared parking lots, about a half mile from both the Broadway and Andrew Red Line stations. Staffed hours are Monday to Thursday 5am to 8pm, Friday 5am to 7pm, Saturday 7am to 1pm and Sunday 9am to 12pm.</p>
            <Link to="/contact/" className="inline-block font-bold underline" style={link}>Get directions</Link>
          </section>
        </div>
      </article>
      <Footer />
    </div>
  )
}
