import React, { useEffect } from 'react'
import HeroSection from './HeroSection.jsx'
import CategoryCarousell from './CategoryCarousell.jsx'
import LatestJobs from './LatestJobs.jsx'
import useGetAllJobs from '../Hooks/useGetAllJobs.jsx'
import { useSelector } from 'react-redux'

const Home = () => {
    useGetAllJobs();

  return (
    <>
      <div>
        <HeroSection/>
        <CategoryCarousell/>
        <LatestJobs/>
      </div>
    </>
  )
}

export default Home