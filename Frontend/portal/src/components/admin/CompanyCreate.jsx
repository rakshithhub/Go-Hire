import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { COMPANY_API_END_POINT } from "../utils/constant";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { setCompany } from "../../redux/slices/companySlice";

const CompanyCreate = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();

  const registerNewCompany = async (data) => {

    const formData = new FormData();
    formData.append('name', data.name);

    try {

      const res = await axios.post(`${COMPANY_API_END_POINT}/register`, formData, {
        headers:{
          "Content-Type": "application/json"
        },
        withCredentials: true
      });

      if (res.data.success) {
        dispatch(setCompany(res.data.company));
        toast.success(res.data.message);
        // const companyId = res?.data?.response?._id;
        // navigate(`/admin/companies/${companyId}`);
        navigate("/admin/companies");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  return (
    <div>
      <div className="max-w-4xl mx-auto">
        <div className="my-10">
          <h1 className="font-bold text-2xl">Your Comapny Name</h1>
          <p className="text-gray-500">
            What would you like to give your company name? you can change this
            later.
          </p>
        </div>
        <form onSubmit={handleSubmit(registerNewCompany)}>
          <Label htmlFor="name">Company Name</Label>
          <Input
            type="text"
            className="my-2"
            placeholder="JobHunt, Microsoft etc."
            id="name"
            {...register('name')}
          />

          <div className="flex items-center gap-2 my-10">
            <Button
              variant="outline"
              className="cursor-pointer"
              onClick={() => navigate("/admin/companies")}
            >
              Cancel
            </Button>
            <Button className="cursor-pointer" type="submit">
              Continue
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompanyCreate;
