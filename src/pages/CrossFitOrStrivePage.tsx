import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '@/components/Footer'

const heading = { fontFamily: "'Space Grotesk', sans-serif" }
const body = { color: 'rgba(220, 226, 247, 0.8)' }
const TRIAL = 'https://crossfitsouthie.sites.zenplanner.com/freeTrial.cfm'

export const CrossFitOrStrivePage = () => {
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }, 0)
  }, [])

  return (
    <div className="font-sans pt-20">
      <section className="py-10 px-4 md:px-8" style={{ backgroundColor: '#0c1322' }}>
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white" style={heading}>CrossFit or STRIVE? Find your fit.</h1>
          <p className="text-lg mb-8" style={body}>Two ways to train, one community. Every class scales to you.</p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-lg p-6 flex flex-col" style={{ backgroundColor: '#191f2f' }}>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-white mb-4" style={heading}>CrossFit</h2>
              <p className="mb-4" style={body}>Coached classes with barbells, gymnastics and conditioning. Choose it if you want to learn Olympic lifts and new skills.</p>
              <p className="mb-6" style={body}>New to it? Start with <Link to="/programs/fundamentals/" className="font-bold underline text-white">Fundamentals</Link>.</p>
              <Link to="/programs/crossfit/" className="mt-auto px-6 py-4 font-bold tracking-wide text-center uppercase text-white" style={{ backgroundColor: '#dc2626' }}>About CrossFit</Link>
            </div>

            <div className="rounded-lg p-6 flex flex-col" style={{ backgroundColor: '#191f2f' }}>
              <h2 className="text-3xl font-black uppercase tracking-tighter text-white mb-4" style={heading}>STRIVE</h2>
              <p className="mb-4" style={body}>HIIT, HYROX and strength training, with no high-skill gymnastics. Choose it if you want a straightforward, hard workout.</p>
              <ul className="space-y-2 mb-6" style={body}>
                <li><Link to="/programs/strive/ssc/" className="font-bold underline text-white">Strength &amp; Conditioning</Link>: basic barbell lifts plus conditioning</li>
                <li><Link to="/programs/strive/hiit/" className="font-bold underline text-white">HIIT</Link>: intervals, no barbells</li>
                <li><Link to="/programs/strive/hyrox/" className="font-bold underline text-white">HYROX</Link>: running and race-style stations, no barbells. Biking can replace running.</li>
              </ul>
              <Link to="/programs/strive/" className="mt-auto px-6 py-4 font-bold tracking-wide text-center uppercase text-white" style={{ backgroundColor: '#dc2626' }}>About STRIVE</Link>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-2xl font-bold text-white mb-4" style={heading}>Still not sure? Try a free class.</p>
            <a href={TRIAL} className="inline-block px-8 py-4 border-2 font-bold tracking-wide text-white" style={{ borderColor: 'white' }}>TRY A FREE CLASS</a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
