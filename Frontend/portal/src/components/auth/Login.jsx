import React from 'react'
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
import { USER_API_END_POINT } from '../utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setData, setLoading } from '../../redux/slices/authSlice.js'
import { Loader } from 'lucide-react'

const Login = () => {
  
  const {register, handleSubmit, watch, formState: {errors}} = useForm({
    defaultValues: {
      role: 'student'
    }
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {loading} = useSelector(store => store.auth);

  const onSubmit = async(data) => {
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/login`, data , {
        headers:{
          "Content-Type":"application/json"
        },
        withCredentials: true,
      });

      if(res.data.success){
        dispatch(setData(res.data.user));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
    } finally{
      dispatch(setLoading(false));
    }
  }

  return (
    <div>
      <div className='flex items-center justify-center max-w-7xl mx-auto mt-10'>
        <form onSubmit={handleSubmit(onSubmit)} className='w-1/2 border border-gray-200 rounded-md px-6 py-8'>
          <h1 className='font-bold text-xl mb-5'>Login</h1>

          <div className='my-4'>
            <Label htmlFor="email" className="mb-2">Email</Label>
            <Input type="email" placeholder="Enter your email" id="email" {...register("email")}/>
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
          {loading ? <Button className="w-full my-4"> <Loader className="mr-2 h-4 w-4 animate-spin" /> </Button> : <Button type="submit" className="w-full my-4 cursor-pointer">Login</Button>}

          <span className='text-sm'>Already have an account? <NavLink to='/signup' className='text-blue-500 cursor-pointer'>Sign Up</NavLink></span>
        </form>
      </div>
    </div>
  )
}

export default Login