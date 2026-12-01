import { useState } from 'react'
import { Link } from 'react-router-dom'

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "CrossFit or STRIVE: which is right for me?",
      answer: "Both are coached group classes that scale to any fitness level.\n\nCrossFit is a high-intensity program that combines weightlifting, gymnastics and conditioning to build strength, endurance and overall health. New to it? Our Fundamentals course teaches the basics first.\n\nSTRIVE is conditioning, strength and endurance training (STRIVE HIIT, STRIVE Strength & Conditioning and STRIVE HYROX) with no high-skill gymnastics and only basic barbell lifts in Strength & Conditioning, so it's quick to learn.\n\nWant to learn Olympic lifts and new skills? Choose CrossFit. Want a straightforward, sweaty workout? Choose STRIVE. Can't decide? CROSSFIT + STRIVE memberships include both.",
      links: [
        { label: "About CrossFit", href: "/programs/crossfit/" },
        { label: "About STRIVE", href: "/programs/strive/" }
      ]
    },
    {
      question: "Do I need to be fit before starting?",
      answer: "Not at all. All levels are welcome. Anyone can do CrossFit, and our Fundamentals program is designed for beginners. It teaches the basic movements before you join regular classes. Our STRIVE classes have no high-skill gymnastics, use barbells only for basic lifts in Strength & Conditioning, and are completely scalable."
    },
    {
      question: "What should I expect in my first class?",
      answer: "Your first class is a complimentary intro session where you'll meet our coaches, learn the basic movements, and get a feel for our community. Arrive 5 to 10 minutes early, wear workout gear, and bring a water bottle. Class workouts include a Base option for every movement. Don't worry about being perfect. We'll guide you through everything."
    },
    {
      question: "What are your membership options?",
      answer: "We have CROSSFIT + STRIVE memberships, STRIVE ONLY memberships (STRIVE HIIT, STRIVE Strength & Conditioning, and STRIVE HYROX), and CrossFit Fundamentals. Plans are monthly and cancel anytime. CROSSFIT + STRIVE memberships range from $149/month for 2 classes per week to $249/month for unlimited. STRIVE ONLY memberships range from $119/month for 2 classes per week to $175/month for unlimited. CrossFit Fundamentals is $99/month. Drop-in classes are $30 each. See the full pricing page for details."
    },
    {
      question: "Do you offer personal training?",
      answer: "Yes. Our experienced personal trainers offer one-on-one coaching tailored to your goals, whether you want to compete, lose weight, build strength, or improve athletic performance. Sessions are $99 each and include custom programming, nutrition guidance, and individual attention. To get set up, email info@crossfitsouthie.com."
    },
    {
      question: "What are your gym hours?",
      answer: "Our staffed hours are Monday to Thursday 5am to 8pm, Friday 5am to 7pm, Saturday 7am to 1pm, and Sunday 9am to 12pm. Unlimited CrossFit members have open gym access all day during staffed hours. Space is limited from 6-7am and 5-7pm on weekdays and 8-10am on Saturdays, and classes always take priority. You can add 24-hour access for a $10/month add-on, which lets you use the gym during non-staffed hours. Check the schedule for class times, which vary throughout the day."
    },
    {
      question: "Do you accept drop-ins?",
      answer: "Yes. Drop-ins are $30 each. To reserve and pay, select a CrossFit or Open Gym option on the schedule. Visiting from out of town? We also have a $75 week pass, which you can purchase on our membership page. You can also email info@crossfitsouthie.com and we can adjust the dates to your visit.",
      links: [
        { label: "View Schedule", href: "/schedule/" },
        { label: "Membership Page", href: "https://crossfitsouthie.sites.zenplanner.com/sign-up-now.cfm" },
        { label: "Email Us", href: "mailto:info@crossfitsouthie.com" }
      ]
    }
  ]

  return (
    <section className="py-4 px-6 md:px-8" style={{ backgroundColor: '#0c1322' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="text-lg" style={{ color: 'rgba(220, 226, 247, 0.7)' }}>
            Quick answers to help you get started
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-lg overflow-hidden"
              style={{ backgroundColor: '#191f2f' }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left transition-colors hover:bg-opacity-80"
                style={{ backgroundColor: openIndex === index ? '#232a3a' : '#191f2f' }}
              >
                <span className="font-bold text-white pr-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {faq.question}
                </span>
                <svg
                  className={`w-6 h-6 flex-shrink-0 transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}
                  style={{ color: '#dc2626' }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {/* Always in the page so search engines can read the answers */}
                <div className="px-6 pb-4" hidden={openIndex !== index}>
                  <p className="text-base leading-relaxed whitespace-pre-line" style={{ color: 'rgba(220, 226, 247, 0.8)' }}>
                    {faq.answer}
                  </p>
                  {faq.links?.map((link) => (
                    <a key={link.href} href={link.href} className="inline-block mt-3 mr-6 font-bold uppercase tracking-wide text-sm hover:underline" style={{ color: '#dc2626', fontFamily: "'Space Grotesk', sans-serif" }}>
                      {link.label} →
                    </a>
                  ))}
                </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <p className="text-base mb-4" style={{ color: 'rgba(220, 226, 247, 0.6)' }}>
            Still have questions?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact/"
              className="px-8 py-3 font-bold uppercase tracking-wide text-sm transition-all hover:scale-105 text-white"
              style={{ backgroundColor: '#232a3a', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Contact Us
            </Link>
            <Link
              to="/what-to-expect/"
              className="px-8 py-3 font-bold uppercase tracking-wide text-sm transition-all hover:scale-105 text-white"
              style={{ backgroundColor: '#dc2626', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              What to Expect
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
