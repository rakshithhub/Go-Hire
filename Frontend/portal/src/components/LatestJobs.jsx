import React from 'react'
import LatestJobCard from './LatestJobCard';
import { useSelector } from 'react-redux';
const LatestJobs = () => {
  const {jobs} = useSelector(store => store.job);

  return (
    <div className='max-w-7xl mx-auto my-20'>
        <h1 className='text-4xl font-bold'><span className='text-[#6A38C2]'>Latest & Top</span> Job Openings</h1>
        <div className='grid grid-cols-3 gap-4 my-8'>
            {
                jobs.length > 0 ? jobs.map((job, index) => (
                    <LatestJobCard key={index} job={job}/>
                )) : <span>No Job Available</span>
            }      
        </div>
    </div>
  )
}

export default LatestJobs