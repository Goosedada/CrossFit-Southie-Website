export const Hero = () => (
  <section className="relative min-h-screen w-full flex items-center justify-start overflow-hidden pt-20">
    <div className="absolute inset-0 z-0">
      <div
        className="w-full h-full opacity-60 bg-cover bg-center bg-[url('/imgs/hero-phone-runners.jpg')] md:bg-[url('/imgs/hero-road-race.jpg')] md:bg-[position:center_60%]"
      />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(0deg, #0c1322 0%, rgba(12, 19, 34, 0.4) 50%, rgba(12, 19, 34, 0.2) 100%)'
      }} />
    </div>
    <div className="relative z-10 px-6 sm:px-8 md:px-20 max-w-5xl">
      <h1 className="text-[clamp(0.7rem,3.6vw,0.875rem)] sm:text-base font-bold uppercase tracking-wider sm:tracking-widest text-white/80 mb-2">
        <span className="block">CrossFit, HYROX &amp; Group </span>
        <span className="block">Fitness Classes in South Boston</span>
      </h1>
      <p className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter uppercase leading-[0.9] mb-4 sm:mb-6 text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        EVERYDAY<br/>
        <span style={{ color: '#dc2626' }}>ATHLETE</span>
      </p>
      <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight mb-3 text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        <span className="block">South Boston Gym</span>{' '}
        CrossFit <span style={{ color: '#dc2626' }}>+</span> STRIVE
      </h2>
      <p className="text-base sm:text-lg md:text-2xl mb-6 sm:mb-10 max-w-2xl leading-relaxed text-white">
        Two ways to train, one community. CrossFit for barbells, gymnastics and conditioning. STRIVE for HIIT, HYROX and strength training with basic barbell lifts, and no high-skill gymnastics. Every class scales to you.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <a
          href="https://crossfitsouthie.sites.zenplanner.com/freeTrial.cfm"
          className="px-6 sm:px-10 py-3 sm:py-5 text-base sm:text-lg md:text-xl font-black uppercase tracking-tighter transition-all hover:scale-105 text-center"
          style={{ backgroundColor: '#dc2626', color: 'white', fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Try a Free Class
        </a>
        <a
          href="/crossfit-or-strive/"
          className="px-6 sm:px-10 py-3 sm:py-5 text-base sm:text-lg md:text-xl font-black uppercase tracking-tighter border transition-all hover:bg-white/10 text-center"
          style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'white', fontFamily: "'Space Grotesk', sans-serif" }}
        >
          CrossFit or STRIVE?
        </a>
      </div>
    </div>
    <div className="absolute bottom-10 right-4 sm:right-10 hidden lg:block">
      <div style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 900,
        fontSize: 'clamp(8rem, 12vw, 12rem)',
        lineHeight: 1,
        color: 'transparent',
        WebkitTextStroke: '1px rgba(220, 38, 38, 0.3)',
        opacity: 0.2,
        userSelect: 'none',
        pointerEvents: 'none'
      }}>STRIVE</div>
    </div>
  </section>
)
