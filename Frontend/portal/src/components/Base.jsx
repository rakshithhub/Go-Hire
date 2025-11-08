import React from 'react'
import { useSelector } from 'react-redux'

const Base = () => {
    const {userData} = useSelector(store => store.auth);
  return (
    <>
        <div className='max-w-full h-[43vh] flex flex-col justify-center items-center'>
            <h6 className='text-lg font-bold text-[#1E3A8A] mb-3'>Connecting top talent with leading companies. Discover opportunities that match your </h6 > 
            <h6 className='text-[#10B981] mb-4'>passion, skills, and goals — all in one place.</h6>
            <h1 className='font-bold text-6xl mb-7'>Welcome to <span className='text-red-500'>Go Hire</span></h1>
            {userData ? (
                <>
                    <h3 className='font-bold text-3xl text-blue-700'>Hello, <span className='text-red-500'>{userData?.fullname}</span> 🦸‍♂️</h3>
                </>
            ):(
                <>
                    <h3 className='font-bold text-3xl text-blue-700'>Please Login First ✋</h3>
                </>
            )}
        </div>
    </>
  )
}

export default Base