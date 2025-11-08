import React, { useEffect } from 'react'
import ApplicantsTable from './ApplicantsTable'
import axios from 'axios';
import { APPLICATION_API_END_POINT } from '../utils/constant';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setApplicants } from '../../redux/slices/applicationSlice';

const Applicants = () => {
    const dispatch = useDispatch();
    const params = useParams();
    const jobId = params.id;
    const { applicants } = useSelector((store) => store.applicants);
  console.log();

    useEffect(() => {
        const fetchData = async() => {
            try {
                const res = await axios.get(`${APPLICATION_API_END_POINT}/${jobId}/applicants`, {withCredentials: true});

                if(res.data.success){
                    dispatch(setApplicants(res.data.job));
                }
            } catch (error) {
                console.log(error); 
            }
        }
        fetchData();
    }, []);
  return (
    <div>
        <div className="max-w-7xl mx-auto">
            <h1 className='font-bold text-xl my-5'>Applicants ({applicants && applicants.applications.length || 0})</h1>
            <ApplicantsTable/>
        </div>
    </div>
  )
}

export default Applicants