import React, { useEffect, useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Contact, Mail, Pen } from 'lucide-react';
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import AppliedJobTable from './AppliedJobTable';
import UpdateProfileDialog from './UpdateProfileDialog';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { APPLICATION_API_END_POINT } from './utils/constant';
import { setAppliedJobByUser } from '../redux/slices/applicationSlice';

const Profile = () => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const {userData} = useSelector(Store => Store.auth);

  useEffect(() => {
    const fetchData = async() => {
      try {
        const res = await axios.get(`${APPLICATION_API_END_POINT}/getjobs`, {withCredentials: true});
        console.log(res);
        
        if(res.data.success){
          dispatch(setAppliedJobByUser(res.data.application));
        }
      } catch (error) {
        console.log();
      }
    }
    fetchData();
  },[])

  return (
    <>
      <div className='max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8'>
        <div className="flex justify-between">
          <div className='flex items-center gap-4'>
            <Avatar className="h-24 w-24">
              <AvatarImage src="https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg"/>
            </Avatar>
            <div>
              <h1 className='font-medium text-xl'>{userData?.fullname}</h1>
              <p>{userData?.profile.bio}</p>
            </div>
          </div>
          <Button className="text-right cursor-pointer" variant="outline" onClick = {() => setOpen(true)} ><Pen/></Button>
        </div>

        <div className='my-5'>
          <div className="flex items-center gap-3 my-2">
            <Mail/>
            <span>{userData?.email}</span>
          </div>

          <div className='flex items-center gap-3 my-2'>
            <Contact/>
            <span>{userData?.phoneNumber}</span>
          </div>
        </div>

        <div className='my-5'>
          <h1>Skills</h1>
          <div className='flex item-center gap-1'>
            {
              userData?.profile.skills.length > 0 ? userData?.profile.skills.map((item, index) => <Badge key={index}>{item}</Badge>) : <span>NA</span>
            }
          </div>
        </div>

        <div className="grid w-ful max-w-sm items-center gap-1.5">
          <Label className="text-md font-bold">Resume</Label>
          {
            userData.profile.resume ? <a target='_blank' href={userData.resume} className='text-blue-500 w-full hover:underline cursor-pointer'>{userData.profile.resume}</a> : <span>NA</span>
          }
        </div>
      </div>

      <div className='max-w-4xl mx-auto bg-white rounded-2xl'>
          <h1 className='font-bold text-lg my-5'>Applied Jobs</h1>
          {/* Application Table */}
          <AppliedJobTable/>
      </div>

      <UpdateProfileDialog setOpen={setOpen} open={open}/>
    </>
  )
}

export default Profile