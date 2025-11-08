import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input";
import { Loader } from 'lucide-react';
import { Button } from "@/components/ui/button"
import { useDispatch, useSelector } from 'react-redux';
import { set, useForm } from 'react-hook-form';
import { setData, setLoading } from '../redux/slices/authSlice';
import axios from 'axios';
import { USER_API_END_POINT } from './utils/constant';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const UpdateProfileDialog = ({open, setOpen}) => {

    const dispatch = useDispatch();
    const {loading} = useSelector(store => store.auth);
    const {userData} = useSelector(store => store.auth);
    const navigate = useNavigate();

    const {register, watch, handleSubmit} = useForm({
        defaultValues: {
            fullname: userData?.fullname,
            email: userData?.email,
            phoneNumber: userData?.phoneNumber,
            bio: userData?.profile.bio,
            skills: userData?.profile.skills,
            resume: userData?.profile.resume,
        }
    });

    const onSubmitHandler = async(data) => {
        const file = data.resume?.[0];
        const formData = new FormData(); //Kiyo ki file bhej raha hu
        formData.append("fullname", data.fullname);
        formData.append("email", data.email);
        formData.append("phoneNumber", data.phoneNumber);    
        formData.append("resume", file);
        formData.append("bio", data.bio);
        formData.append("skill", data.skills);
        
        try {
            dispatch(setLoading(true));


            const res = await axios.post(`${USER_API_END_POINT}/profile/update`, formData, {
                headers:{
                "Content-Type": "multipart/form-data"
                },
                withCredentials: true,
            });
            
            if(res.data.success){
                dispatch(setData(res.data.user));
                toast.success(res.data.message);
                navigate("/home");
            }

        } catch (error) {
            toast.error(error.response.data.message);
        } finally{
            dispatch(setLoading(false));
        }
    }

  return (
    <div>
        <Dialog open={open}>
            {/* <DialogTrigger>Open</DialogTrigger> */}
            <DialogContent className="max-w-[425px]" onInteractOutside={() => setOpen(false)}>
                <DialogHeader>
                <DialogTitle>Update Profile</DialogTitle>
                {/* <DialogDescription>
                    This action cannot be undone. This will permanently delete your account
                    and remove your data from our servers.
                </DialogDescription> */}
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmitHandler)}>
                    <div className="grid gap-4 py-4">
                        <div className='grid grid-cols-4 items-center gap-4'>
                            <Label htmlFor="fullname" className="text-right">Name</Label>
                            <Input className="col-span-3" id="fullname" {...register("fullname")}/>
                        </div>

                    </div>
                    <div className="grid gap-4 py-4">
                        <div className='grid grid-cols-4 items-center gap-4'>
                            <Label htmlFor="email" className="text-right">Email</Label>
                            <Input className="col-span-3" id="email" {...register("email")}/>
                        </div>

                    </div>
                    <div className="grid gap-4 py-4">
                        <div className='grid grid-cols-4 items-center gap-4'>
                            <Label htmlFor="phoneNumber" className="text-right">Number</Label>
                            <Input className="col-span-3" id="phoneNumber" {...register("phoneNumber")}/>
                        </div>

                    </div>
                    <div className="grid gap-4 py-4">
                        <div className='grid grid-cols-4 items-center gap-4'>
                            <Label htmlFor="bio" className="text-right">Bio</Label>
                            <Input className="col-span-3" id="bio" {...register("bio")} placeholder="Enter Your Bio"/>
                        </div>
                    </div>
                    <div className="grid gap-4 py-4">
                        <div className='grid grid-cols-4 items-center gap-4'>
                            <Label htmlFor="skills" className="text-right">Skills</Label>
                            <Input className="col-span-3" id="skills" {...register("skills")} placeholder="Enter Your Skills"/>
                        </div>
                    </div>
                    <div className="grid gap-4 py-4">
                        <div className='grid grid-cols-4 items-center gap-4'>
                            <Label htmlFor="resume" className="text-right">Resume</Label>
                            <Input type="file" accept="application/pdf" className="col-span-3" id="resume" {...register("resume")}/>
                        </div>
                    </div>
                    <DialogFooter>
                        {loading ? <Button className="w-full my-4"> <Loader className="mr-2 h-4 w-4 animate-spin" /> </Button> : <Button type="submit" className="w-full my-4 cursor-pointer">Update</Button>}
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    </div>
  )
}

export default UpdateProfileDialog