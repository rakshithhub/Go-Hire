import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import AdminJobsTable from "./AdminJobsTable";
import { adminJobSearchByText, setAllAdminJobs } from "../../redux/slices/adminJobSlice";
import axios from "axios";
import { JOB_API_END_POINT } from "../utils/constant";

const AdminJobs = () => {
  const naviagte = useNavigate();
  const dispatch = useDispatch();
  const [input, setInput] = useState("");

  useEffect(() => {
    dispatch(adminJobSearchByText(input));
  }, [input]);

    useEffect(() => {
      const fetchData = async () => {
        try {
          const res = await axios.get(`${JOB_API_END_POINT}/get`, {
            withCredentials: true,
          });
  
          if (res.data.success) {
            dispatch(setAllAdminJobs(res.data.jobs));
          }
        } catch (error) {
          console.log(error);
        }
      };
      fetchData();
    }, []);
  return (
    <div>
      <div className="max-w-6xl mx-auto my-10">
        <div className="flex items-center justify-between my-5">
          <Input
            className="w-fit"
            placeholder="Filter by name"
            onChange={(e) => setInput(e.target.value)}
          />
          <Button
            onClick={() => naviagte("/admin/jobs/create")}
            className="cursor-pointer"
          >
            New Job
          </Button>
        </div>
        <AdminJobsTable />
      </div>
    </div>
  );
};

export default AdminJobs;
