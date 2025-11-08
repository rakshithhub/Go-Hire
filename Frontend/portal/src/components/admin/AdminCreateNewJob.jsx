import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { COMPANY_API_END_POINT, JOB_API_END_POINT } from "../utils/constant";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader } from "lucide-react";

const AdminCreateNewJob = () => {
  const navigate = useNavigate();
  const { companies } = useSelector((store) => store.company);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, reset, control } = useForm({
    defaultValues: {
      company: "", // default value
    },
  });

  const submitHandler = async (data) => {
    try {
      setLoading(true);
      const res = await axios.post(`${JOB_API_END_POINT}/register`, data, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.success);
        navigate("/admin/jobs");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-center w-screen my-5">
        <form
          onSubmit={handleSubmit(submitHandler)}
          className="p-8 max-w-4xl border border-gray-200 shadow-lg rounded-md"
        >
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                type="text"
                name="title"
                id="title"
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                {...register("title")}
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Input
                type="text"
                name="description"
                id="description"
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                {...register("description")}
              />
            </div>
            <div>
              <Label htmlFor="requirement">Requirement</Label>
              <Input
                type="text"
                name="requirement"
                id="requirement"
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                {...register("requirement")}
              />
            </div>
            <div>
              <Label htmlFor="salary">Salary</Label>
              <Input
                type="text"
                name="salary"
                id="salary"
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                {...register("salary")}
              />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                type="text"
                name="location"
                id="location"
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                {...register("location")}
              />
            </div>
            <div>
              <Label htmlFor="jobType">Job Type</Label>
              <Input
                type="text"
                name="jobType"
                id="jobType"
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                {...register("jobType")}
              />
            </div>
            <div>
              <Label htmlFor="position">Position</Label>
              <Input
                type="text"
                name="position"
                id="position"
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                {...register("position")}
              />
            </div>
            <div>
              <Label htmlFor="experienceLevel">Experience</Label>
              <Input
                type="text"
                name="experienceLevel"
                id="experienceLevel"
                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                {...register("experienceLevel")}
              />
            </div>

            <div>
              <Label htmlFor="company" className="my-1">
                Company
              </Label>
              {companies?.length >= 0 && (
                <Controller
                  name="company"
                  control={control}
                  rules={{ required: "Company is required" }}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-[180px] cursor-pointer">
                        <SelectValue placeholder="Select a company" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Companies</SelectLabel>
                          {companies.map((company) => (
                            <SelectItem key={company._id} value={company._id}>
                              {company.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  )}
                />
              )}
            </div>
          </div>
          {loading ? (
            <Button className="w-full my-4">
              {" "}
              <Loader className="mr-2 h-4 w-4 animate-spin" /> Please Wait...
            </Button>
          ) : (
            <Button className="w-full cursor-pointer mt-5" type="submit">
              New Post Job
            </Button>
          )}

          {companies.length === 0 && (
            <p className="text-xs text-red-600 font-bold text-center my-3">
              *Please register a company first before posting a jobs
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default AdminCreateNewJob;
