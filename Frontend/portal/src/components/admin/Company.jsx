import React, { useEffect, useState } from 'react'
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CompaniesTable from './CompaniesTable';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setCompanyByText } from '../../redux/slices/companySlice';


const Company = () => {
  const naviagte = useNavigate();
  const dispatch = useDispatch();
  const [input, setInput] = useState("");

  useEffect(() => {
    dispatch(setCompanyByText(input));
  },[input]);
  
  return (
    <div>
      <div className="max-w-6xl mx-auto my-10">
        <div className='flex items-center justify-between my-5'>
          <Input className="w-fit" placeholder="Filter by name" onChange={(e) => setInput(e.target.value)}/>
          <Button onClick={() => naviagte("/admin/companies/create")} className="cursor-pointer">New Company</Button>
        </div>
        <CompaniesTable/>
      </div>
    </div>
  )
}

export default Company