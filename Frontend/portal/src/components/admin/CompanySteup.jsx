import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import axios from "axios";
import { COMPANY_API_END_POINT } from "../utils/constant";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setCompany } from "../../redux/slices/companySlice";



const CompanySteup = () => {
  const params = useParams();
  const companyId = params.id;
  const naviagte = useNavigate();
  const dispatch = useDispatch();
  // const {loading} = useSelector(store => store.auth);
  const {company} = useSelector(store => store.company)
  const { register, watch, handleSubmit, reset} = useForm({
    defaultValues: {
      name: company?.name,
      description: company?.description,
      website: company?.website,
      location: company?.location,
      logo: company?.logo || null,
    }
  });
  const [loading, setLoading] = useState(false);

  const submitHandler = async (data) => {
    const file = data.logo?.[0];
    
    const formData = new FormData();
    formData.append("name", data.name ? data.name : null);
    formData.append("description", data.description ? data.description : null);
    formData.append("website", data.website ? data.website : null);
    formData.append("location", data.location ? data.location : null);

    if(file) formData.append("logo", file);

    try {
        setLoading(true);
      const res = await axios.post(
        `${COMPANY_API_END_POINT}/update/${companyId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {

        toast.success(res.data.message);
        naviagte("/admin/companies");
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${COMPANY_API_END_POINT}/get/${companyId}`, {withCredentials: true});

        if(res.data.success){
          dispatch(setCompany(res.data.company));

          reset({
            name: res.data.company.name || null,
            description: res.data.company.description || null,
            website: res.data.company.website || null,
            location: res.data.company.location || null,
            logo: res.data.company.logo || null,
          });
        }
      } catch (error) {
        console.log(error.messages);
      }
    }
    fetchData();
  },[companyId]);

  const selectFile = watch("logo")?.[0];

  return (
    <div>
      <div className="max-w-xl mx-auto my-20">
        <form onSubmit={handleSubmit(submitHandler)}>
          <div className="flex item-center gap-5 p-8">
            <p
              className="flex items-center gap-2 text-gray-500 font-semibold cursor-pointer"
              variant="outline"
              onClick={() => naviagte("/admin/companies")}
            >
              {" "}
              <ArrowLeft /> Back
            </p>
            <h1 className="font-bold text-xl">Company Setup</h1>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name" className="mb-2">Company Name</Label>
              <Input type="text" id="name" name="name" {...register("name")} />
            </div>
            <div>
              <Label htmlFor="description" className="mb-2">Description</Label>
              <Input
                type="text"
                id="description"
                name="description"
                {...register("description")}
              />
            </div>
            <div>
              <Label htmlFor="website" className="mb-2">Website</Label>
              <Input
                type="text"
                id="website"
                name="website"
                {...register("website")}
              />
            </div>
            <div>
              <Label htmlFor="location" className="mb-2">Location</Label>
              <Input
                type="text"
                id="location"
                name="location"
                {...register("location")}
              />
            </div>
            <div>
              <Label htmlFor="logo" className="mb-2">Logo*</Label>
              <Input
                type="file"
                accept="image/*"
                id="logo"
                name="logo"
                {...register("logo")}
              />
              {selectFile && (
                  <p className="text-sm text-gray-600">Selected: {selectFile.name}</p>
                )}
            </div>
          </div>
          {loading ? (
            <Button className="w-full mt-8" disabled={loading}>
              <Loader className="mr-2 h-4 w-4 animate-spin"/> <span>Please Wait...</span>
            </Button>
          ) : (
            <Button type="submit" className="w-full mt-8 cursor-pointer">
              Update
            </Button>
          )}
        </form>
      </div>
    </div>
  );
};

export default CompanySteup;
