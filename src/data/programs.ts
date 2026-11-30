export type ProgramAction = { label: string; href: string }

export type ProgramSection = { heading: string; text: string; list?: string[]; link?: { label: string; href: string } }

export type Program = {
  name: string
  slug: string
  parent?: string
  shortDescription: string
  fullDescription: string
  image: string
  imagePosition?: string
  isFlagship?: boolean
  // Replaces the free class and join buttons
  actions?: ProgramAction[]
  // Replaces the standard "... in South Boston" search listing text
  seoDescription?: string
  // Longer page content shown under the buttons
  sections?: ProgramSection[]
  faqs?: { q: string; a: string }[]
  photos?: { src: string; alt: string }[]
}

export const programs: Program[] = [
  {
    name: 'CrossFit',
    slug: 'crossfit',
    shortDescription: 'Constant variety, functional movements, high intensity. Our core methodology for total fitness.',
    fullDescription: 'Strength and conditioning for every level.\nCrossFit builds all-around fitness using everyday movements, done at an intensity that is right for you. Whether you want to lose weight, build muscle, get better at a sport or simply feel better, every class scales to you.',
    sections: [
      { heading: 'What you will do', text: 'Workouts change constantly and mix three kinds of training:', list: [
        'Bodyweight: pull-ups, push-ups, sit-ups, box jumps and rope climbs',
        'Weightlifting: barbells, kettlebells, medicine balls and sandbags',
        'Conditioning: running, rowing, biking and jump rope',
      ] },
      { heading: 'Every workout scales to you', text: 'We change the weight, distance or movement, not the program. You will not be asked to lift more than you are ready for.', list: [
        'Weightlifting starts with a PVC pipe, then moves up to a 15, 33 or 45 lb bar',
        'Rope climbs start from the ground with a pull to stand, then a knotted rope, then proper foot technique on 10 to 25 ft ropes',
      ] },
      { heading: 'Why it works', text: 'Three ideas drive our training:', list: [
        'Functional movements: things you do in real life, like standing up from a chair, picking something up or putting it overhead',
        'Constant variety: new challenges help you keep progressing and avoid plateaus',
        'Intensity: you work hard at your own level, which is where results come from',
      ] },
      { heading: 'Ten kinds of fitness', text: 'We train endurance, stamina, strength, flexibility, power, speed, coordination, agility, balance and accuracy. Our specialty is not specializing.', link: { label: 'Read about the 10 components of physical fitness', href: '/10-components-physical-fitness/' } },
      { heading: 'Health, not just performance', text: 'You do not need to want to be an athlete. Getting stronger and fitter supports healthy blood pressure, body composition and bone density, and strength helps you stay independent as you age.' },
      { heading: 'New to CrossFit?', text: 'Your first class is a free intro session. If you want to build a foundation before joining regular classes, our Fundamentals course meets Mondays and Thursdays at 7pm, except holidays.', link: { label: 'See what to expect', href: '/what-to-expect/' } },
    ],
    faqs: [
      { q: 'Do I need to be in shape to start?', a: 'No. All levels are welcome and every class scales to you.' },
      { q: 'What happens at my first class?', a: 'Your first class is a complimentary intro session. Arrive 5 to 10 minutes early, wear workout gear and bring a water bottle.' },
      { q: 'How much does CrossFit cost?', a: 'CROSSFIT + STRIVE memberships start at $149 a month and include STRIVE classes too. See the pricing page for all options.' },
    ],
    image: '/imgs/crossfit-front-squats.jpg',
    imagePosition: '50% 72%',
    isFlagship: true
  },
  {
    name: 'STRIVE HYROX',
    slug: 'hyrox',
    parent: 'strive',
    shortDescription: 'The world series of fitness racing. High-volume cardio and functional strength endurance.',
    fullDescription: 'HYROX is the World Series of Fitness Racing. Train for competition with running and functional exercises combined. Ideal for athletes preparing for HYROX events. This program combines endurance running with functional fitness exercises in a race format. Whether you are looking to compete in HYROX events or simply improve your overall conditioning, this program will push you to new limits.',
    image: '/imgs/hyrox-sled.jpg',
    imagePosition: '50% 15%',
    photos: [
      { src: '/imgs/hyrox-sandbag-lunges.jpg', alt: 'Two athletes doing sandbag lunges at CrossFit Southie' },
    ]
  },
  {
    name: 'STRIVE HIIT',
    slug: 'hiit',
    parent: 'strive',
    shortDescription: 'Our signature conditioning-focused program. Low skill, maximum effort, total sweat.',
    fullDescription: 'STRIVE HIIT is high-intensity interval training that burns calories and improves cardiovascular fitness. Perfect for those new to fitness or looking for a fast-paced, effective workout. Classes feature a variety of exercises designed to maximize calorie burn and improve overall fitness in a supportive group environment.',
    seoDescription: 'STRIVE HIIT classes at our South Boston gym. Coached, scalable interval training with no barbells. From $119 a month. Try a free class.',
    sections: [
      { heading: 'Who STRIVE HIIT is for', text: 'STRIVE HIIT suits anyone who wants a fast-paced, coached group workout at our South Boston gym, including people who are new to fitness. There are no barbells or high-skill gymnastics, and every class is completely scalable.' },
      { heading: 'What a class trains', text: 'High-intensity interval training alternates hard efforts with recovery. Classes use a variety of exercises to build cardiovascular fitness, burn calories and improve overall conditioning, with a coach leading the group.', link: { label: 'See the class schedule', href: 'https://crossfitsouthie.sites.zenplanner.com/calendar.cfm' } },
      { heading: 'HIIT class pricing', text: 'STRIVE ONLY memberships are $119 a month for 2 classes a week, $149 for 3 and $175 for unlimited. Each includes STRIVE HIIT, STRIVE Strength & Conditioning and STRIVE HYROX. CROSSFIT + STRIVE memberships, from $149 a month, include these classes too. Memberships are monthly and can be cancelled any time. STRIVE class packs are $99 for 5, $179 for 10 and $299 for 20, and a single drop-in class is $30.', link: { label: 'See all pricing', href: '/pricing/' } },
      { heading: 'Visit our South Boston gym', text: 'We are at 383 Dorchester Ave Front in South Boston, with two large shared parking lots. Staffed hours are Monday to Thursday 5am to 8pm, Friday 5am to 7pm, Saturday 7am to 1pm and Sunday 9am to 12pm.', link: { label: 'Get directions', href: '/contact/' } },
    ],
    faqs: [
      { q: 'Do I need to be in shape to start?', a: 'No. All levels are welcome and every class scales to you.' },
      { q: 'What happens at my first class?', a: 'Your first class is a complimentary intro session. Arrive 5 to 10 minutes early, wear workout gear and bring a water bottle.' },
      { q: 'Are there barbells in STRIVE HIIT?', a: 'No. STRIVE classes have no barbells or high-skill gymnastics.' },
    ],
    image: '/imgs/strive-hiit-bikes.jpg',
    imagePosition: '50% 40%'
  },
  {
    name: 'STRIVE Strength & Conditioning',
    slug: 'ssc',
    parent: 'strive',
    shortDescription: 'Building lean muscle and improving athletic performance.',
    fullDescription: 'STRIVE Strength & Conditioning is focused on building lean muscle, improving athletic performance, and enhancing overall fitness through structured strength training and conditioning. This program uses progressive overload and periodization to help you reach your strength and fitness goals.',
    seoDescription: 'Coached strength and conditioning classes at our South Boston gym. Scalable, no barbells, from $119 a month. Try a free class.',
    sections: [
      { heading: 'Who Strength & Conditioning is for', text: 'This class is for people who want structured, coached strength training in a group at our South Boston gym. There are no barbells or high-skill gymnastics, and every class is completely scalable.' },
      { heading: 'How the training works', text: 'Workouts combine strength training with conditioning. Progressive overload means the challenge builds gradually as you get stronger, and periodization organizes training into phases, so you can build lean muscle and improve athletic performance.', link: { label: 'See the class schedule', href: 'https://crossfitsouthie.sites.zenplanner.com/calendar.cfm' } },
      { heading: 'Strength class pricing', text: 'STRIVE ONLY memberships are $119 a month for 2 classes a week, $149 for 3 and $175 for unlimited. Each includes STRIVE HIIT, STRIVE Strength & Conditioning and STRIVE HYROX. CROSSFIT + STRIVE memberships, from $149 a month, include these classes too. Memberships are monthly and can be cancelled any time. STRIVE class packs are $99 for 5, $179 for 10 and $299 for 20, and a single drop-in class is $30.', link: { label: 'See all pricing', href: '/pricing/' } },
      { heading: 'Visit our South Boston gym', text: 'We are at 383 Dorchester Ave Front in South Boston, with two large shared parking lots. Staffed hours are Monday to Thursday 5am to 8pm, Friday 5am to 7pm, Saturday 7am to 1pm and Sunday 9am to 12pm.', link: { label: 'Get directions', href: '/contact/' } },
    ],
    faqs: [
      { q: 'Do I need strength training experience?', a: 'No. All levels are welcome and every class scales to you.' },
      { q: 'What happens at my first class?', a: 'Your first class is a complimentary intro session. Arrive 5 to 10 minutes early, wear workout gear and bring a water bottle.' },
      { q: 'Does the class use barbells?', a: 'No. STRIVE classes have no barbells or high-skill gymnastics.' },
    ],
    image: '/imgs/ssc-kettlebells.jpg',
    imagePosition: '50% 35%'
  },
  {
    name: 'Fundamentals',
    slug: 'fundamentals',
    shortDescription: 'Build a foundation before joining regular classes. Learn proper movement patterns.',
    fullDescription: 'Our Fundamentals program is a CrossFit program specifically designed for beginners to build a foundation before joining regular classes. This monthly course meets every Monday and Thursday at 7pm (except holidays). It teaches proper movement patterns, builds confidence, and prepares you for group fitness classes. You will learn the basics of weightlifting, gymnastics, and conditioning in a safe and supportive environment. Ideal for those new to CrossFit or high-intensity training.',
    image: '/imgs/fundamentals.jpg'
  },
  {
    name: 'PERSONAL TRAINING',
    slug: 'personal-training',
    shortDescription: 'Individualized programming and 1-on-1 attention for specific goals and accelerated results.',
    fullDescription: 'Our Personal Training program offers one-on-one personalized coaching tailored to your specific fitness goals. Includes custom programming, nutrition guidance, and individual attention from our certified personal trainers. Whether you are looking to lose weight, build muscle, prepare for competition, or rehabilitate an injury, our trainers will create a customized plan to help you achieve your goals.',
    seoDescription: 'One-on-one personal training at our South Boston gym. Custom programming and nutrition guidance, $99 per session.',
    sections: [
      { heading: 'Who personal training is for', text: 'One-on-one coaching at our South Boston gym for beginners who want individual attention, members working on a specific skill or lift, and anyone training toward a goal such as losing weight, building muscle or preparing for a competition.' },
      { heading: "What's included", text: 'Each program is built around you, with one-on-one coaching, custom programming, nutrition guidance and individual attention from our trainers.', link: { label: 'Meet our coaches', href: '/team/' } },
      { heading: 'Personal training pricing', text: 'Personal training is $99 per session.', link: { label: 'See all pricing', href: '/pricing/' } },
      { heading: 'How to get started', text: 'Email info@crossfitsouthie.com and tell us your goals and the times that work for you.', link: { label: 'Email us', href: 'mailto:info@crossfitsouthie.com?subject=Personal%20Training' } },
      { heading: 'Related one-on-one services', text: 'We also offer nutrition coaching with Coach Bobby Kasmire, and physical therapy with Carly Stote, DPT, whose practice is inside our gym.', link: { label: 'Physical therapy', href: '/programs/physical-therapy/' } },
      { heading: 'Visit our South Boston gym', text: 'We are at 383 Dorchester Ave Front in South Boston, with two large shared parking lots. Staffed hours are Monday to Thursday 5am to 8pm, Friday 5am to 7pm, Saturday 7am to 1pm and Sunday 9am to 12pm.', link: { label: 'Get directions', href: '/contact/' } },
    ],
    faqs: [
      { q: 'How much is a personal training session?', a: 'Sessions are $99 each.' },
      { q: 'Is personal training good for beginners?', a: 'Yes. Your trainer builds the plan around your experience and goals.' },
      { q: 'How do I book a session?', a: 'Email info@crossfitsouthie.com to get set up.' },
    ],
    image: '/imgs/personaltraining.jpg'
  },
  {
    name: 'Nutrition Coaching',
    slug: 'nutrition-coaching',
    shortDescription: '1-on-1 nutrition coaching with Coach Bobby Kasmire. $99 consult or $225/month coaching.',
    fullDescription: 'One-on-one nutrition coaching with Coach Bobby Kasmire, who holds a Bachelor of Science in Nutrition Sciences. Start with a one-time consult, or sign up for monthly 1:1 coaching.',
    image: '/imgs/bobby.jpg',
    imagePosition: '50% 15%',
    actions: [
      { label: 'BOOK A CONSULT', href: 'https://crossfitsouthie.sites.zenplanner.com/sign-up-now.cfm' },
      { label: 'EMAIL US', href: 'mailto:info@crossfitsouthie.com?subject=Nutrition%20Coaching' },
      { label: 'MEET BOBBY', href: '/coaches/bobby-kasmire/' }
    ],
    seoDescription: 'Nutrition coaching in South Boston with Coach Bobby Kasmire, B.S. in Nutrition Sciences. $99 consult or $225 per month 1:1 coaching.',
    sections: [
      { heading: 'One-time consult: $99', text: 'A 45 to 60 minute session by video, phone or in person. You send a 3-day food log first, then get a written starting plan with 3 to 5 specific changes to start with, plus a follow-up email within a week.', link: { label: 'Book a consult', href: 'https://crossfitsouthie.sites.zenplanner.com/sign-up-now.cfm' } },
      { heading: '1:1 coaching: $225 per month', text: 'A 3-month minimum that includes an intake consult, a custom plan, a 15 to 20 minute check-in every week, and text and email support answered within one business day on weekdays. You also get help with grocery lists, meal ideas, and restaurant and travel strategies, and you finish with a month 3 plan you can follow on your own.', link: { label: 'Email us to start coaching', href: 'mailto:info@crossfitsouthie.com?subject=Nutrition%20Coaching' } },
      { heading: 'What to know first', text: 'This is general nutrition coaching. If you have a medical condition managed by diet, are pregnant, or have signs of disordered eating, we will refer you to your doctor or a registered dietitian.' },
    ],
    faqs: [
      { q: 'How much is nutrition coaching?', a: 'A one-time consult is $99. 1:1 coaching is $225 per month with a 3-month minimum.' },
      { q: 'Can I do it remotely?', a: 'The one-time consult can be done by video, phone or in person.' },
    ]
  },
  {
    name: 'Physical Therapy',
    slug: 'physical-therapy',
    shortDescription: 'Carly Stote, DPT: Strength and Sports Physical Therapy, inside our gym.',
    fullDescription: 'Carly Stote, Doctor of Physical Therapy, runs her own practice, Strength and Sports Physical Therapy & Recovery Center, in the PT room at the back of CrossFit Southie.\n\nWhat To Expect\nPersonalized, one-on-one physical therapy focused on relieving pain, restoring movement and getting you back to the activities and sports you love.\n\nTreatments\nDry needling, Graston, cupping, soft tissue massage, active release techniques and joint mobilizations.\n\nInsurance\nThe practice accepts most insurances and also offers cash-based services and bodywork recovery options.',
    image: '/imgs/carly.png',
    imagePosition: 'top',
    actions: [
      { label: 'SCHEDULE PT', href: 'https://www.myclinicportal.com/?mcp=0732b5d89h0qqm9ip0&g=1' },
      { label: 'PRACTICE WEBSITE', href: 'https://www.strengthandsportsptboston.com' },
      { label: 'MEET CARLY', href: '/coaches/carly-stote/' }
    ],
    seoDescription: 'Physical therapy in South Boston with Carly Stote, DPT, of Strength and Sports Physical Therapy & Recovery Center, inside CrossFit Southie.'
  },
  {
    name: 'STRIVE',
    slug: 'strive',
    shortDescription: 'HIIT, Strength & Conditioning and HYROX classes in one program.',
    fullDescription: 'STRIVE is our program for people who want coached group training that builds conditioning, strength and endurance. One program gives you access to three types of classes: HIIT, Strength & Conditioning and HYROX.\n\nThree Ways To Train\nSTRIVE HIIT is our signature conditioning class: low skill, maximum effort. STRIVE Strength & Conditioning builds lean muscle and athletic performance through progressive strength training. STRIVE HYROX combines running with functional exercises to prepare you for fitness racing or simply improve your overall conditioning.\n\nMembership\nSTRIVE memberships include HIIT, Strength & Conditioning and HYROX classes, with 2x per week, 3x per week and unlimited options. They are monthly and can be cancelled at any time. CrossFit memberships also include access to these classes.',
    image: '/imgs/strive-hiit-bikes.jpg',
    imagePosition: '50% 40%'
  }
]

// Programs with a parent live under it, e.g. /programs/strive/hyrox
export const programPath = (program: { slug: string; parent?: string }) =>
  program.parent ? `/programs/${program.parent}/${program.slug}/` : `/programs/${program.slug}/`

export const subPrograms = (slug: string) => programs.filter((p) => p.parent === slug)

// Menu order for the top-level programs
export const menuPrograms = ['crossfit', 'strive', 'fundamentals', 'personal-training', 'nutrition-coaching', 'physical-therapy'].map(
  (slug) => programs.find((p) => p.slug === slug)!
)
