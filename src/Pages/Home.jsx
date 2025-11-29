import React from 'react'
import HomeBanner from '../Components/HomeBanner'
import WhyChoose from '../Components/WhyChoose'
import FAQ from '../Components/FAQ'
import HeroResumeSection from '../Components/HeroResumeSection'
import Feedback from '../Components/Feedback'
import ResumeTemplatesSection from '../Components/ResumeTemplatesSection'
import HomeFilterSection from '../Components/HomeFilterSection'

const Home = () => {
  return (
    <div>
      <HomeBanner/>
      <ResumeTemplatesSection/>
      <WhyChoose/>
      <HomeFilterSection/>
      <FAQ/>
      <Feedback/>
      <HeroResumeSection/>
      
    </div>
  )
}

export default Home
