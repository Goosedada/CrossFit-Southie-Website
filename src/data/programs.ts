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
  // Show the photo only on the home page card, not at the top of the program page
  hideHeroImage?: boolean
  // Extra Tailwind classes to adjust the photo crop on larger screens
  heroBoxClass?: string
  heroImageClass?: string
  cardImageClass?: string
  isFlagship?: boolean
  // Replaces the free class and join buttons
  actions?: ProgramAction[]
  // Replaces the standard "... in South Boston" search listing text
  seoTitle?: string
  h1?: string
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
    h1: 'CrossFit Classes in South Boston',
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
      { heading: 'New to CrossFit?', text: 'Your first class is a free intro session. If you want to build a foundation before joining regular classes, our Fundamentals course meets Tuesdays and Thursdays at 7pm, except holidays.', link: { label: 'See what to expect', href: '/what-to-expect/' } },
    ],
    faqs: [
      { q: 'Do I need to be in shape to start?', a: 'No. All levels are welcome and every class scales to you.' },
      { q: 'What happens at my first class?', a: 'Your first class is a complimentary intro session. Arrive 5 to 10 minutes early, wear workout gear and bring a water bottle.' },
      { q: 'How much does CrossFit cost?', a: 'CROSSFIT + STRIVE memberships start at $149 a month and include STRIVE classes too. See the pricing page for all options.' },
    ],
    image: '/imgs/fundamentals.jpg',
    isFlagship: true
  },
  {
    name: 'STRIVE HYROX',
    slug: 'hyrox',
    h1: 'HYROX Training Classes in South Boston',
    parent: 'strive',
    shortDescription: 'Running plus functional strength in a race format. Train for a HYROX event or just get fitter.',
    fullDescription: 'Train for the world series of fitness racing.\nSTRIVE HYROX combines running with functional exercises like sled pushes, sandbag lunges and wall balls. Whether you are signed up for a HYROX race or just want serious endurance and conditioning, every class scales to you.\nNot a runner? All running can be subbed with biking.',
    seoTitle: 'HYROX Boston Training & Classes | CrossFit Southie',
    seoDescription: 'HYROX training and classes in Boston (South Boston) at CrossFit Southie. Coached running and functional strength, all levels. From $119/mo. First class free.',
    sections: [
      { heading: 'What is HYROX?', text: 'HYROX is a fitness race held around the world. Each race alternates running with functional workout stations, so it rewards both endurance and strength. Anyone can enter, from first-timers to elite athletes.' },
      { heading: 'What you will do in class', text: 'Classes are coached and built around the kind of work you will see on race day:', list: [
        'Running intervals to build race pace and endurance',
        'Sleds, sandbags, wall balls and kettlebells',
        'Rowing, ski erg and other machine work',
        'Practice moving from running to stations and back while tired',
      ] },
      { heading: 'Who it is for', text: 'STRIVE HYROX suits anyone getting ready for a HYROX race, runners who want more strength, and anyone who likes hard, steady conditioning. There are no barbells or high-skill gymnastics, and every class is completely scalable.' },
      { heading: 'Pricing', text: 'STRIVE HYROX is included in every STRIVE and CROSSFIT + STRIVE membership:', list: [
        'STRIVE ONLY: $119 a month for 2 classes a week, $149 for 3, $175 unlimited',
        'CROSSFIT + STRIVE: from $149 a month',
        'STRIVE class packs: $99 for 5, $179 for 10, $299 for 20',
        'Single drop-in class: $30',
      ], link: { label: 'See all pricing', href: '/pricing/' } },
      { heading: 'Visit our South Boston gym', text: 'We are at 383 Dorchester Ave Front in South Boston, with two large shared parking lots, about a half mile from both the Broadway and Andrew Red Line stations. Staffed hours are Monday to Thursday 5am to 8pm, Friday 5am to 7pm, Saturday 7am to 1pm and Sunday 9am to 12pm.', link: { label: 'Get directions', href: '/contact/' } },
    ],
    faqs: [
      { q: 'Do I have to sign up for a HYROX race?', a: 'No. Plenty of members take the class just for the conditioning.' },
      { q: 'I am new to fitness. Can I still join?', a: 'Yes. Coaches scale the weights, distances and pace to you.' },
      { q: 'What happens at my first class?', a: 'Your first class is a complimentary intro session. Arrive 5 to 10 minutes early, wear workout gear and running shoes, and bring a water bottle.' },
    ],
    image: '/imgs/hyrox-sled.jpg',
    imagePosition: '50% 15%',
    photos: [
      { src: '/imgs/hyrox-sandbag-lunges.jpg', alt: 'Two athletes doing sandbag lunges at CrossFit Southie' },
    ]
  },
  {
    name: 'STRIVE HIIT',
    slug: 'hiit',
    h1: 'HIIT Classes in South Boston',
    seoTitle: 'HIIT Classes in South Boston, MA | CrossFit Southie',
    parent: 'strive',
    shortDescription: 'Our signature conditioning-focused program. Low skill, maximum effort, total sweat.',
    fullDescription: 'Low skill. Maximum effort. Total sweat.\nSTRIVE HIIT is coached high-intensity interval training that builds your heart and lung fitness and burns calories in a fast-paced group class. It is a great place to start if you are new to fitness.',
    seoDescription: 'STRIVE HIIT classes at our South Boston gym. Coached, scalable interval training with no barbells. From $119 a month. Try a free class.',
    sections: [
      { heading: 'How a class works', text: 'High-intensity interval training alternates hard bursts of work with short recovery. A coach leads the group the whole way through.', list: [
        'A warm-up to get you moving',
        'Intervals using bikes, rowers, kettlebells, dumbbells and bodyweight moves',
        'A cool-down so you leave feeling good',
      ], link: { label: 'See the class schedule', href: 'https://crossfitsouthie.sites.zenplanner.com/calendar.cfm' } },
      { heading: 'Why people love it', text: 'HIIT gets a lot done in a short time:', list: [
        'Builds cardiovascular fitness and stamina',
        'Burns calories and improves overall conditioning',
        'Easy to learn: no barbells or high-skill gymnastics',
        'The group and the coach keep you motivated',
      ] },
      { heading: 'Who it is for', text: 'Anyone who wants a fast-paced, coached workout, including people who are new to fitness or coming back after time off. Every class is completely scalable.' },
      { heading: 'Pricing', text: 'STRIVE HIIT is included in every STRIVE and CROSSFIT + STRIVE membership:', list: [
        'STRIVE ONLY: $119 a month for 2 classes a week, $149 for 3, $175 unlimited',
        'CROSSFIT + STRIVE: from $149 a month',
        'STRIVE class packs: $99 for 5, $179 for 10, $299 for 20',
        'Single drop-in class: $30',
      ], link: { label: 'See all pricing', href: '/pricing/' } },
      { heading: 'Visit our South Boston gym', text: 'We are at 383 Dorchester Ave Front in South Boston, with two large shared parking lots, about a half mile from both the Broadway and Andrew Red Line stations. Staffed hours are Monday to Thursday 5am to 8pm, Friday 5am to 7pm, Saturday 7am to 1pm and Sunday 9am to 12pm.', link: { label: 'Get directions', href: '/contact/' } },
    ],
    faqs: [
      { q: 'Do I need to be in shape to start?', a: 'No. All levels are welcome and every class scales to you.' },
      { q: 'What happens at my first class?', a: 'Your first class is a complimentary intro session. Arrive 5 to 10 minutes early, wear workout gear and bring a water bottle.' },
      { q: 'Are there barbells in STRIVE HIIT?', a: 'No. STRIVE HIIT has no barbells or high-skill gymnastics.' },
    ],
    image: '/imgs/strive-hiit-bikes.jpg',
    imagePosition: '50% 40%'
  },
  {
    name: 'STRIVE Strength & Conditioning',
    slug: 'ssc',
    h1: 'Strength & Conditioning Classes in South Boston',
    seoTitle: 'Strength & Conditioning in South Boston | CrossFit Southie',
    parent: 'strive',
    shortDescription: 'Building lean muscle and improving athletic performance.',
    fullDescription: 'Get stronger, step by step.\nSTRIVE Strength & Conditioning is coached group strength training paired with conditioning. It builds lean muscle and athletic performance, using basic barbell lifts only, with no complicated lifts.',
    seoDescription: 'Coached strength and conditioning classes at our South Boston gym. Scalable, basic barbell lifts only, from $119 a month. Try a free class.',
    sections: [
      { heading: 'How the training works', text: 'Each class pairs strength work with conditioning, and the plan builds over time:', list: [
        'Strength: basic barbell lifts, dumbbells, kettlebells, sleds and bodyweight exercises',
        'Conditioning: rowers, bikes and other machines to finish strong',
        'Progressive overload: the challenge goes up gradually as you get stronger',
        'Training phases: workouts are organized in blocks so you keep progressing',
      ], link: { label: 'See the class schedule', href: 'https://crossfitsouthie.sites.zenplanner.com/calendar.cfm' } },
      { heading: 'Who it is for', text: 'People who want structured, coached strength training in a group, including anyone who would rather skip Olympic lifting and high-skill gymnastics. Barbell work is limited to basic lifts, and every class is completely scalable.' },
      { heading: 'What you can expect', text: 'Stick with it and you can expect to:', list: [
        'Build lean muscle and get stronger',
        'Move better in everyday life and in sports',
        'Improve your conditioning at the same time',
      ] },
      { heading: 'Pricing', text: 'STRIVE Strength & Conditioning is included in every STRIVE and CROSSFIT + STRIVE membership:', list: [
        'STRIVE ONLY: $119 a month for 2 classes a week, $149 for 3, $175 unlimited',
        'CROSSFIT + STRIVE: from $149 a month',
        'STRIVE class packs: $99 for 5, $179 for 10, $299 for 20',
        'Single drop-in class: $30',
      ], link: { label: 'See all pricing', href: '/pricing/' } },
      { heading: 'Visit our South Boston gym', text: 'We are at 383 Dorchester Ave Front in South Boston, with two large shared parking lots, about a half mile from both the Broadway and Andrew Red Line stations. Staffed hours are Monday to Thursday 5am to 8pm, Friday 5am to 7pm, Saturday 7am to 1pm and Sunday 9am to 12pm.', link: { label: 'Get directions', href: '/contact/' } },
    ],
    faqs: [
      { q: 'Do I need strength training experience?', a: 'No. All levels are welcome and coaches scale every class to you.' },
      { q: 'What happens at my first class?', a: 'Your first class is a complimentary intro session. Arrive 5 to 10 minutes early, wear workout gear and bring a water bottle.' },
      { q: 'Does the class use barbells?', a: 'Yes, for basic lifts only. There are no Olympic lifts or high-skill gymnastics.' },
    ],
    image: '/imgs/ssc-kettlebells.jpg',
    imagePosition: '50% 35%'
  },
  {
    name: 'Fundamentals',
    slug: 'fundamentals',
    shortDescription: 'Build a foundation before joining regular classes. Learn proper movement patterns.',
    fullDescription: 'The best way to start CrossFit.\nFundamentals is a small-group course for beginners. You learn the core movements safely, build confidence, and finish ready to join any class on the schedule.',
    seoDescription: 'CrossFit Fundamentals in South Boston: a monthly beginner course, Tuesdays and Thursdays at 7pm, $99. Learn the movements with a coach.',
    sections: [
      { heading: 'When it meets', text: 'Fundamentals runs as a monthly course:', list: [
        'Every Tuesday and Thursday at 7pm for the month (except holidays)',
        'Small group with personal attention from a coach',
        '$99 for the month',
      ], link: { label: 'Sign up', href: 'https://crossfitsouthie.sites.zenplanner.com/sign-up-now.cfm' } },
      { heading: 'What you will learn', text: 'Each session builds on the last:', list: [
        'The basic movements: squat, deadlift, press and pull',
        'An introduction to Olympic weightlifting and gymnastics',
        'Conditioning on rowers, bikes and more',
        'How to scale any workout to your level',
      ] },
      { heading: 'Who it is for', text: 'Anyone new to CrossFit or high-intensity training, and anyone returning after a long break who wants to rebuild good habits. No experience needed.' },
      { heading: 'After Fundamentals', text: 'When you finish, you will be ready for regular CrossFit classes. Fundamentals grads can join with a CROSSFIT + STRIVE membership, which also includes STRIVE classes.', link: { label: 'See membership pricing', href: '/pricing/' } },
    ],
    faqs: [
      { q: 'Do I have to do Fundamentals before CrossFit classes?', a: 'No. It is an optional on-ramp for anyone who wants to learn the movements before joining regular classes.' },
      { q: 'Can I try a class first?', a: 'Yes. Your first class is a free intro session.' },
    ],
    image: '/imgs/crossfit-front-squats.jpg',
    imagePosition: '50% 72%',
    heroBoxClass: 'md:aspect-[4/3]',
    heroImageClass: 'md:!object-[50%_70%]',
    cardImageClass: 'md:!object-[50%_38%]'
  },
  {
    name: 'PERSONAL TRAINING',
    slug: 'personal-training',
    shortDescription: 'Individualized programming and 1-on-1 attention for specific goals and accelerated results.',
    fullDescription: 'Your goals. Your plan. Your coach.\nWork one-on-one with a coach on a plan made just for you.',
    actions: [
      { label: 'SIGN UP NOW', href: 'https://crossfitsouthie.sites.zenplanner.com/sign-up-now.cfm' },
      { label: 'EMAIL US', href: 'mailto:info@crossfitsouthie.com?subject=Personal%20Training' }
    ],
    seoDescription: 'One-on-one personal training at our South Boston gym. Custom programming and nutrition guidance, $99 per session.',
    sections: [
      { heading: "What's included", text: 'Every session is built around you:', list: [
        'One-on-one coaching from an experienced trainer',
        'Custom programming for your goals',
        'Nutrition guidance',
        'Individual attention on technique and form',
      ], link: { label: 'Meet our coaches', href: '/team/' } },
      { heading: 'Who it is for', text: 'Personal training is a great fit if you:', list: [
        'Are new to training and want individual attention',
        'Want to work on a specific skill or lift',
        'Have a goal like losing weight, building muscle or preparing for a competition',
        'Are returning from an injury and want a careful plan',
      ] },
      { heading: 'Your personal trainers', text: 'All of our head coaches take personal training clients:', list: ['Chris Gosler', 'Bobby Kasmire', 'LeLe Xavier', 'Chris Berretta', 'Sebastian Buhaley'], link: { label: 'Read their bios', href: '/team/' } },
      { heading: 'Where you train', text: 'Sessions are at our South Boston gym, a 10,000 sq ft facility with showers, changing rooms and equipment including barbells, kettlebells and rowers.' },
      { heading: 'Pricing', text: 'Personal training is $99 per session.', link: { label: 'See all pricing', href: '/pricing/' } },
      { heading: 'How to get started', text: 'Sign up online, or email info@crossfitsouthie.com with your goals and the times that work for you, and we will match you with a coach.', link: { label: 'Sign up now', href: 'https://crossfitsouthie.sites.zenplanner.com/sign-up-now.cfm' } },
      { heading: 'Related one-on-one services', text: 'We also offer nutrition coaching with Coach Bobby Kasmire, and physical therapy with Carly Stote, DPT, whose practice is inside our gym.', link: { label: 'Physical therapy', href: '/programs/physical-therapy/' } },
      { heading: 'Visit our South Boston gym', text: 'We are at 383 Dorchester Ave Front in South Boston, with two large shared parking lots, about a half mile from both the Broadway and Andrew Red Line stations. Staffed hours are Monday to Thursday 5am to 8pm, Friday 5am to 7pm, Saturday 7am to 1pm and Sunday 9am to 12pm.', link: { label: 'Get directions', href: '/contact/' } },
    ],
    faqs: [
      { q: 'How do I book a session?', a: 'Sign up online or email info@crossfitsouthie.com to get set up.' },
      { q: 'How much does personal training cost?', a: '$99 per session.' },
      { q: 'Who are the personal trainers?', a: 'Our head coaches: Chris Gosler, Bobby Kasmire, LeLe Xavier, Chris Berretta and Sebastian Buhaley.' },
      { q: 'Do I need experience to work with a personal trainer?', a: 'No. Personal training is a great fit if you are new to training and want individual attention.' },
      { q: 'Can a trainer help with one skill or lift?', a: 'Yes. Sessions can focus on a specific skill or lift, or on a goal like building muscle or preparing for a competition.' },
      { q: 'Where is personal training held?', a: 'At our gym at 383 Dorchester Ave Front in South Boston, with two large shared parking lots, about a half mile from both the Broadway and Andrew Red Line stations.' },
    ],
    image: '/imgs/personaltraining.jpg'
  },
  {
    name: 'Nutrition Coaching',
    slug: 'nutrition-coaching',
    shortDescription: '1-on-1 nutrition consults and monthly coaching.',
    fullDescription: 'Eat to support your training and your life.\nOne-on-one nutrition coaching with Coach Bobby Kasmire, who holds a Bachelor of Science in Nutrition Sciences. Start with a one-time consult, or get ongoing support with monthly 1:1 coaching.',
    image: '/imgs/storefront.jpg',
    imagePosition: '50% 60%',
    hideHeroImage: true,
    actions: [
      { label: 'BOOK A CONSULT', href: 'https://crossfitsouthie.sites.zenplanner.com/sign-up-now.cfm' },
      { label: 'EMAIL US', href: 'mailto:info@crossfitsouthie.com?subject=Nutrition%20Coaching' },
      { label: 'MEET BOBBY', href: '/coaches/bobby-kasmire/' }
    ],
    seoDescription: 'Nutrition coaching at our South Boston gym with Bobby Kasmire, B.S. in Nutrition Sciences. $99 consult or $225 a month 1:1 coaching.',
    sections: [
      { heading: 'One-time consult: $99', text: 'A good place to start if you want a clear plan:', list: [
        '45 to 60 minutes by video, phone or in person',
        'You send a 3-day food log beforehand',
        'You get a written starting plan with 3 to 5 specific changes',
        'Follow-up email within a week',
      ], link: { label: 'Book a consult', href: 'https://crossfitsouthie.sites.zenplanner.com/sign-up-now.cfm' } },
      { heading: '1:1 coaching: $225 per month', text: 'Ongoing support to build habits that last (3-month minimum):', list: [
        'Intake consult and a custom plan',
        '15 to 20 minute check-in every week',
        'Text and email support, answered within one business day on weekdays',
        'Help with grocery lists, meal ideas, restaurants and travel',
        'A month 3 plan you can follow on your own',
      ], link: { label: 'Email us to start coaching', href: 'mailto:info@crossfitsouthie.com?subject=Nutrition%20Coaching' } },
      { heading: 'Your nutrition coach', text: 'Coach Bobby Kasmire holds a Bachelor of Science in Nutrition Sciences and also coaches CrossFit at our gym.', link: { label: 'Meet Bobby', href: '/coaches/bobby-kasmire/' } },
      { heading: 'Nutrition coaching at a South Boston gym', text: 'We are at 383 Dorchester Ave Front in South Boston, with two large shared parking lots, about a half mile from both the Broadway and Andrew Red Line stations. You can pair nutrition coaching with our fitness classes or personal training.', link: { label: 'See fitness classes', href: '/fitness-classes/' } },
      { heading: 'What to know first', text: 'This is general nutrition coaching. If you have a medical condition managed by diet, are pregnant, or have signs of disordered eating, we will refer you to your doctor or a registered dietitian.' },
    ],
    faqs: [
      { q: 'How much is nutrition coaching?', a: 'A one-time consult is $99. 1:1 coaching is $225 per month with a 3-month minimum.' },
      { q: 'Can I do it remotely?', a: 'The one-time consult can be done by video, phone or in person.' },
      { q: 'Where is nutrition coaching in South Boston?', a: 'In-person consults are at CrossFit Southie, 383 Dorchester Ave Front.' },
      { q: 'What do I do before a consult?', a: 'Send a 3-day food log beforehand. You will get a written starting plan with 3 to 5 specific changes.' },
      { q: 'Will you help with everyday eating?', a: 'Yes. 1:1 coaching includes help with grocery lists, meal ideas, restaurants and travel.' },
    ]
  },
  {
    name: 'Physical Therapy',
    slug: 'physical-therapy',
    shortDescription: 'Carly Stote, DPT: Strength and Sports Physical Therapy, inside our gym.',
    fullDescription: 'Physical therapy, right inside the gym.\nCarly Stote, Doctor of Physical Therapy, runs her own practice, Strength and Sports Physical Therapy & Recovery Center, in the PT room at the back of CrossFit Southie.',
    image: '/imgs/carly.png',
    imagePosition: 'top',
    actions: [
      { label: 'SCHEDULE PT', href: 'https://www.myclinicportal.com/?mcp=0732b5d89h0qqm9ip0&g=1' },
      { label: 'PRACTICE WEBSITE', href: 'https://www.strengthandsportsptboston.com' },
      { label: 'MEET CARLY', href: '/coaches/carly-stote/' }
    ],
    seoDescription: 'Physical therapy in South Boston with Carly Stote, DPT, of Strength and Sports Physical Therapy & Recovery Center, inside CrossFit Southie.',
    sections: [
      { heading: 'What to expect', text: 'Personalized, one-on-one physical therapy focused on:', list: [
        'Relieving pain',
        'Restoring movement',
        'Getting you back to the activities and sports you love',
      ] },
      { heading: 'Treatments', text: 'Depending on your needs, treatment can include:', list: [
        'Dry needling',
        'Graston',
        'Cupping',
        'Soft tissue massage',
        'Active release techniques',
        'Joint mobilizations',
      ] },
      { heading: 'Insurance', text: 'The practice accepts most insurances and also offers cash-based services and bodywork recovery options.', link: { label: 'Schedule an appointment', href: 'https://www.myclinicportal.com/?mcp=0732b5d89h0qqm9ip0&g=1' } },
    ]
  },
  {
    name: 'STRIVE',
    slug: 'strive',
    h1: 'STRIVE Group Fitness Classes in South Boston',
    seoTitle: 'STRIVE Fitness Classes in South Boston | CrossFit Southie',
    shortDescription: 'HIIT, Strength & Conditioning and HYROX classes in one program.',
    fullDescription: 'Three ways to train. One membership.\nSTRIVE is coached group training for conditioning, strength and endurance. Barbells are used only for basic lifts in Strength & Conditioning, there are no high-skill gymnastics, and every class scales to you, so it works whether you are brand new or already fit.',
    seoDescription: 'STRIVE group fitness classes in South Boston: HIIT, Strength & Conditioning and HYROX. All levels. From $119 a month. Try a free class.',
    sections: [
      { heading: 'Choose your class', text: 'One membership gives you all three:', list: [
        'STRIVE HIIT: our signature conditioning class. Low skill, maximum effort',
        'STRIVE Strength & Conditioning: build lean muscle and athletic performance',
        'STRIVE HYROX: running plus functional exercises to prepare for fitness racing',
      ], link: { label: 'See the class schedule', href: 'https://crossfitsouthie.sites.zenplanner.com/calendar.cfm' } },
      { heading: 'How STRIVE is different from CrossFit', text: 'STRIVE classes skip the complex barbell lifts and high-skill gymnastics. Only Strength & Conditioning uses barbells, for basic lifts. You still get coaching, intensity and a great group, with movements that are quick to learn.' },
      { heading: 'Memberships', text: 'Monthly memberships you can cancel at any time:', list: [
        'STRIVE ONLY: $119 a month for 2 classes a week, $149 for 3, $175 unlimited',
        'CROSSFIT + STRIVE: from $149 a month, includes CrossFit and STRIVE classes',
        'Class packs: $99 for 5, $179 for 10, $299 for 20',
      ], link: { label: 'See all pricing', href: '/pricing/' } },
    ],
    faqs: [
      { q: 'Do I need experience?', a: 'No. All levels are welcome and every class scales to you.' },
      { q: 'Can I mix different STRIVE classes?', a: 'Yes. Every STRIVE membership includes HIIT, Strength & Conditioning and HYROX.' },
      { q: 'How do I try it?', a: 'Your first class is a free intro session. Book it online and arrive 5 to 10 minutes early.' },
    ],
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
