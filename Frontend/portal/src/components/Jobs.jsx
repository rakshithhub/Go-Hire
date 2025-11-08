import React, { useEffect, useState } from 'react'
import FilterCard from './FilterCard'
import Job from './Job';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';


const Jobs = () => {
  const {jobs, searchQuery} = useSelector(store => store.job);
  const {userData} = useSelector(store => store.auth);
  const [filterJob, setFilterJob] = useState(jobs);
  const navigate = useNavigate();

  useEffect(() => {
    if(!userData){
    let res = alert("Please Login...");
    
      if(!res){
        navigate("/login");
      }
    }
  }, [userData, navigate])

  useEffect(() => {
    if(searchQuery){
      const filterJobs = jobs.filter((job) => {
        return job.title.toLowerCase().includes(searchQuery.toLowerCase()) || job.description.toLowerCase().includes(searchQuery.toLowerCase()) || job.location.toLowerCase().includes(searchQuery.toLowerCase())
      })
      setFilterJob(filterJobs);
    }else{
      setFilterJob(jobs);
    }
  }, [jobs, searchQuery]);
  
  return (
    <div className='max-w-7xl mx-auto mt-5'>
      {/* Filter Page */}
      <div className='flex gap-5'>
        <div className='w-20%'>
          <FilterCard/>
        </div>
          {/* Job Card */}
          {
            filterJob.length <= 0 ? <span>Job not found</span> : (
              
              <div className='flex-1 h-[88vh] overflow-y-auto pb-5'>
                <div className='grid grid-cols-3 gap-4'>
                    {filterJob.map((job, index) => (
                      <motion.div 
                      initial={{opacity: 0, x: 100}}
                      animate={{opacity: 1, x: 0}}
                      exit={{opacity: 0, x: -100}}
                      transition={{duration: 0.3}}
                      key={job._id}> 
                        <Job job={job}/>
                      </motion.div>
                    ))}
                  
                </div>
              </div>
            )
          }
     
      </div>
    </div>
  )
}

export default Jobs