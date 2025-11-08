import React from 'react'
import { Button } from "@/components/ui/button";
import { Bookmark } from 'lucide-react';
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useNavigate } from 'react-router-dom';

const Job = ({job}) => {

    const navigate = useNavigate();

    const navigateRoute = (jobId) => {
        navigate(`/jobs/description/${jobId}`);
    }
  return (
    <div className='p-5 rounded-md shadow-xl bg-white border border-gray-200'>
        <div className='flex items-center justify-between'>
            <p className='text-sm text-gray-500'>2 day's ago</p>
            <Button variant="outline" classname="rounded-full" size="icon"><Bookmark/></Button>
        </div>

        <div className='flex items-center gap-2 my-2'>
            <Button className='p-6' variant="outline" size="icon">
                <Avatar>
                    <AvatarImage src="https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg"/>
                </Avatar>
            </Button>
            <div>
                <h1 className='font-medium text-lg'>{job?.company?.name}</h1>
                <p className='text-sm text-gray-600'>India</p>
            </div>
        </div>
        <div>
            <h1 className='font-bold text-lg my-2'>{job?.title}</h1>
            <p className='text-sm text-gray-600'>{job?.description}</p>
        </div>

        <div className='flex items-center gap-2 mt-4'>
            <Badge variant="ghost" className="text-blue-700 font-bold">{job?.position} Position</Badge>
            <Badge variant="ghost" className="text-[#F83002] font-bold">{job?.jobType}</Badge>
            <Badge variant="ghost" className="text-[#7209b7] font-bold">{job?.salary} LPA</Badge>
        </div>

        <div className='flex item-center gap-4 mt-4'>
            <Button variant="outline" className='cursor-pointer' onClick={() => navigateRoute(job?._id)}>Details</Button>
            <Button className="bg-[#7209b7] cursor-pointer">Save For Later</Button>
        </div>
    </div>
  )
}

export default Job