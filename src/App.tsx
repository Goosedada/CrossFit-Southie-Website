import { Routes, Route } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { FloatingCTA } from '@/components/FloatingCTA'
import HelpBot from '@/components/HelpBot'
import { ScrollToHash } from '@/components/ScrollToHash'
import { RouteMeta } from '@/components/RouteMeta'
import { HomePage } from '@/pages/HomePage'
import { SchedulePage } from '@/pages/SchedulePage'
import { CrossFitOrStrivePage } from '@/pages/CrossFitOrStrivePage'
import { PricingPage } from '@/pages/PricingPage'
import { TeamPage } from '@/pages/TeamPage'
import { CoachDetail } from '@/pages/CoachDetail'
import { ProgramDetail } from '@/pages/ProgramDetail'
import { WhatToExpectPage } from '@/pages/WhatToExpectPage'
import { ContactPage } from '@/pages/ContactPage'
import { FitnessComponentsPage } from '@/pages/FitnessComponentsPage'
import { FitnessClassesPage } from '@/pages/FitnessClassesPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ArchivePostPage } from '@/pages/ArchivePostPage'
import { archivePosts } from '@/data/archivePosts'

function App() {
  return (
    <div className="font-sans" style={{ backgroundColor: '#0c1322' }}>
      <ScrollToHash />
      <RouteMeta />
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/what-to-expect" element={<WhatToExpectPage />} />
        <Route path="/coaches/:slug" element={<CoachDetail />} />
        <Route path="/programs/:slug" element={<ProgramDetail />} />
        <Route path="/programs/:parent/:slug" element={<ProgramDetail />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/crossfit-or-strive" element={<CrossFitOrStrivePage />} />
        <Route path="/fitness-classes" element={<FitnessClassesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/10-components-physical-fitness" element={<FitnessComponentsPage />} />
        {archivePosts.map((post) => (
          <Route key={post.slug} path={`/${post.slug}`} element={<ArchivePostPage post={post} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <FloatingCTA />
      <HelpBot />
    </div>
  )
}

export default App
