import React, { useState } from 'react'
import { Label } from "@/components/ui/label"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { NavLink, useNavigate } from 'react-router-dom'
import {useForm} from 'react-hook-form'
import axios from 'axios'
import { USER_API_END_POINT } from '../utils/constant.js'
import {  } from "@/components/ui/sonner"
import { toast } from "sonner"
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '../../redux/slices/authSlice.js'
import { Loader } from 'lucide-react'



const Signup = () => {
  
  const dispatch = useDispatch();
  const {loading} = useSelector(store => store.auth);

  const {register, handleSubmit, watch, formState: {errors}} = useForm({
    defaultValues: {
      role: 'student'
    }
  });

  const navigate = useNavigate();

  const onSubmit = async (data) => {

    const file = data.profilePhoto?.[0];

    const formData = new FormData();
    formData.append("fullname", data.fullname);
    formData.append("role", data.role);
    formData.append("email", data.email);
    formData.append("phoneNumber", data.phoneNumber);    
    formData.append("profilePhoto", file);
    formData.append("password", data.password);

    
     try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers:{
          "Content-Type": "multipart/form-data"
        },
        withCredentials: true,
      });

      if(res.data.success){
        toast.success(res.data.message)
        navigate("/login")

      }
     } catch (error) {
      console.log(error);
      toast.error(error.message)
     } finally{
        dispatch(setLoading(false));
     }
  }

  const selectedFile = watch("profilePhoto")?.[0];

  return (
    <div>
      <div className='flex items-center justify-center max-w-7xl mx-auto mt-10'>
        <form onSubmit={handleSubmit(onSubmit)} className='w-1/2 border border-gray-200 rounded-md px-6 py-8'>
          <h1 className='font-bold text-xl mb-5'>Sign Up</h1>
          
          <div className='my-4'>
            <Label htmlFor="fullname" className="mb-2">Your Fullname</Label>
            <Input type="text" placeholder="Enter your name" id="fullname" {...register("fullname")}/>
          </div>

          <div className='my-4'>
            <Label htmlFor="email" className="mb-2">Email</Label>
            <Input type="email" placeholder="Enter your email" id="email" {...register("email")}/>
          </div>

          <div className='my-4'>
            <Label htmlFor="phonenumber" className="mb-2">Phone Number</Label>
            <Input type="text" placeholder="Phone Number" id="phoneNumber" {...register("phoneNumber", {minLength: {value: 10, message: "Invaild number"}, maxLength: {value: 10, message: "Maximum 10 digit"}} )}/>
            {errors.phoneNumber && <p className="text-sm text-gray-600">{errors.phoneNumber.message}</p> }
          </div>

          <div className='my-4'>
            <Label htmlFor="password" className="mb-2">Password</Label>
            <Input type="password" placeholder="Password" id="password" {...register("password")}/>
          </div>

          <div className='flex items-center justify-between my-4'>
            <RadioGroup className='flex items-center gap-5'>
              <div className="flex items-center gap-3">
                <Input type="radio" name="role" value="student" className="cursor-pointer" id="r1" {...register("role")}/>
                <Label htmlFor="r1">Student</Label>
              </div>
              <div className="flex items-center gap-3">
                <Input type="radio" name="role" value="recruiter" className="cursor-pointer" id="r2" {...register("role")}/>
                <Label htmlFor="r2">Recruiter</Label>
              </div>
            </RadioGroup>
          </div>

          <div className='flex items-center gap-3 my-4'>
                <Label htmlFor="">Profile</Label>
                <Input accept="image/*" type="file" className="cursor-pointer" {...register("profilePhoto")}/>
                {selectedFile && (
                  <p className="text-sm text-gray-600">Selected: {selectedFile.name}</p>
                )}
          </div>
          {loading ? <Button className="w-full my-4"> <Loader className="mr-2 h-4 w-4 animate-spin" /> </Button> : <Button type="submit" className="w-full my-4 cursor-pointer">SignUp</Button>}

          <span className='text-sm'>Already have an account? <NavLink to='/login' className='text-blue-500'>Login</NavLink></span>
        </form>
      </div>
    </div>

  )
}

export default Signup