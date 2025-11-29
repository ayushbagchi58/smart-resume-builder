import React from 'react'
import CoverLetterGenerator from '../Components/CoverLetterGenerator'
import ShareResumeSection from '../Components/ShareResumeSection'
import CreateResumeSection from '../Components/CreateResumeSection'
import CoverLetterTestimonials from '../Components/CoverLetterTestimonials'
import FAQ from '../Components/FAQ'
import CoverLetterBanner from '../Components/CoverLetterBanner'

const CoverLetter = () => {
  return (
    <div>
      <CoverLetterGenerator />
      <CoverLetterTestimonials />
      <CreateResumeSection />
      <ShareResumeSection />
      <CoverLetterBanner />
      <FAQ />
    </div>
  )
}

export default CoverLetter