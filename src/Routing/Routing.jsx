import React, { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from '../Layouts/Header'
import Footer from '../Layouts/Footer'
import ScrollToTop from '../Components/ScrollToTop'
const Home = lazy(() => import('../Pages/Home'))
const Error404 = lazy(() => import('../Pages/Error404'))
const CoverLetter = lazy(() => import('../Pages/CoverLetter'))
const CreateAccount = lazy(() => import('../Pages/CreateAccount'))
const Login = lazy(() => import('../Pages/Login'))
const Resume = lazy(() => import('../Pages/Resume'))
const AdminReg = lazy(() => import('../Pages/AdminReg'))
const AdminLogin = lazy(() => import('../Pages/AdminLogin'))
const UserProfile = lazy(() => import('../Pages/UserProfile'))
const AdminDashboard = lazy(() => import('../Pages/AdminDashboard'))
const Pricing = lazy(() => import('../Pages/Pricing'))
const CareerCraftResumeBuilder = lazy(() => import('../Pages/CareerCraftResumeBuilder'))
const ResumeForm = lazy(() => import('../Pages/ResumeForm'))
const ResumeTemplate = lazy(() => import('../Pages/ResumeTemplate'))
const PersonalDetails = lazy(() => import('../Pages/PersonalDetails'))
const Viewprofile=lazy(()=>import('../Pages/ViewProfile'))
const Routing = () => {
  return (
    <div>
      <Header />
      <ScrollToTop />
      <Suspense fallback={<div className="text-center py-10 text-lg font-semibold">Loading...</div>}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='*' element={<Error404 />} />
          <Route path='/coverletter' element={<CoverLetter />} />
          <Route path='/createaccount' element={<CreateAccount />} />
          <Route path='/login' element={<Login />} />
          <Route path='/resume' element={<Resume />} />
          <Route path='/admin' element={<AdminReg />} />
          <Route path='/adminlogin' element={<AdminLogin />} />
          <Route path='/admindashboard' element={<AdminDashboard />} />
          <Route path='/myprofile' element={<UserProfile />} />
          <Route path='/pricing' element={<Pricing />} />
          <Route path='/careerCraft' element={<CareerCraftResumeBuilder />} />
          <Route path='/resume-form/:templateId?' element={<ResumeForm />} />
          <Route path='/resume-template' element={<ResumeTemplate />} />
          <Route path='/resume-edit/:id' element={<PersonalDetails />} />
          <Route path='/viewprofile' element={<Viewprofile/>}/>
        </Routes>
      </Suspense>
      <Footer />
    </div>
  )
}

export default Routing
