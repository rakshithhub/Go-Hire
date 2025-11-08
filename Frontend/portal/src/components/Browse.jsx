import React, { useEffect } from 'react'
import Job from './Job';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../redux/slices/jobSlice';
import useGetAllJobs from '../Hooks/useGetAllJobs';

const randomJobs = [1,2,3];


const Browse = () => {
  useGetAllJobs();
  const dispatch = useDispatch();
  const { jobs } = useSelector(store => store.job);

  useEffect(() => {
    return () => {
      dispatch(setSearchQuery(""));
    }
  }, [])

  return (
    <div className='max-w-7xl mx-auto my-10'>
      <h1 className='font-bold text-xl my-10'>Search Results ({jobs.length})</h1>
      <div className='grid grid-cols-3 gap-4 mt-5'>
        {
          jobs.map((job, index) => (
            <Job key={job._id} job={job}/>
          ))
        }
      </div>
    </div>
  )
}

export default Browse