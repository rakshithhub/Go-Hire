import React, { useEffect, useState } from 'react'
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button";
import { data, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from './utils/constant.js';
import { setJob } from '../redux/slices/jobSlice';
import { toast } from 'sonner';

const JobDescription = () => {
    const params = useParams();
    const jobId = params.id;
    const dispatch = useDispatch();
    const {job} = useSelector(store => store.job);
    const {userData} = useSelector(store => store.auth);
    const [isApplied, setIsApplied] = useState(true);
    const navigate = useNavigate();


    const checkApplied = () => {
        const isValid = job?.applications?.some(application => application.applicant === userData?._id) || false;
        return isValid;
    }

    useEffect(() => {
        const fetchData = async() => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {withCredentials: true});                
                
                if(res.data.success){
                    dispatch(setJob(res.data.job));
                    const result = checkApplied();
                    setIsApplied(result);
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchData();
    }, [jobId, dispatch, setIsApplied, isApplied, userData]);
    
    const applyHandler = async () => {
        try {
            const res = await axios.post(`${APPLICATION_API_END_POINT}/apply/${jobId}`, {}, {withCredentials: true});

            if(res.data.success){
                navigate("/home");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }
  return (
    <div className='max-w-7xl mx-auto my-10'>
        <div className='flex items-center justify-between'>
            <div>
                <h1 className='font-bold text-xl'>{job?.title}</h1>
                <div className='flex items-center gap-2 mt-4'>
                    <Badge variant="ghost" className="text-blue-700 font-bold">{job?.position} Position</Badge>
                    <Badge variant="ghost" className="text-[#F83002] font-bold">{job?.jobType}</Badge>
                    <Badge variant="ghost" className="text-[#7209b7] font-bold">{job?.salary} LPA</Badge>
                </div>
            </div>

            <Button className={`rounded-lg ${isApplied ? 'bg-gray-600 cursor-not-allowed' : 'bg-[#7209b7] hover::bg-[#5f32ad]'}`}onClick = {isApplied ? null : applyHandler}>{isApplied ? "Already Applied" : "Apply Now"}</Button>
        </div>

        <h1 className='border-b-2 border-b-gray-300 font-medium py-4'>{job?.description}</h1>
        <div className='my-4'>
            <h1 className='font-bold my-1'>Role: <span className='pl-4 font-normal text-gray-800'>{job?.title}</span></h1>
            <h1 className='font-bold my-1'>Location: <span className='pl-4 font-normal text-gray-800'>{job?.location}</span></h1>
            <h1 className='font-bold my-1'>Description: <span className='pl-4 font-normal text-gray-800'>{job?.description}</span></h1>
            <h1 className='font-bold my-1'>Experience: <span className='pl-4 font-normal text-gray-800'>{job?.experienceLevel} Year</span></h1>
            <h1 className='font-bold my-1'>Salary: <span className='pl-4 font-normal text-gray-800'>{job?.salary} LPA</span></h1>
            <h1 className='font-bold my-1'>Total Applicants: <span className='pl-4 font-normal text-gray-800'>{job?.applications.length}</span></h1>
            <h1 className='font-bold my-1'>Posted Date: <span className='pl-4 font-normal text-gray-800'>{job?.createdAt}</span></h1>
        </div>
    </div>
  )
}

export default JobDescription