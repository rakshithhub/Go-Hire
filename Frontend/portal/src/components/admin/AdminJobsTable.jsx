import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import axios from "axios";
import { JOB_API_END_POINT } from "../utils/constant.js";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setAllAdminJobs } from "../../redux/slices/adminJobSlice";

const AdminJobsTable = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { allAdminJobs, adminJobSearchByTexts } = useSelector(
    (store) => store.admin
  );
  const [adminJobs, setAdminJobs] = useState([]);

  useEffect(() => {
    const filterJobs =
      allAdminJobs.length >=0 &&
      allAdminJobs.filter((job) => {
        if (!adminJobSearchByTexts) return job;

        return job?.title?.toLowerCase().includes(adminJobSearchByTexts.toLowerCase());
      });

    setAdminJobs(filterJobs);
  }, [allAdminJobs, adminJobSearchByTexts]);

  return (
    <div>
      <Table>
        <TableCaption>A list of your recent registered companies</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Comapny Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        {adminJobs.length <= 0 ? (
          <>
            <span>No Company Found</span>
          </>
        ) : (
          adminJobs.map((job) => (
              <TableBody key={job._id}>
                <TableCell>{job.company.name}</TableCell>
                <TableCell>{job.title}</TableCell>
                <TableCell>{job.createdAt.split("T")[0]}</TableCell>
                <TableCell className="text-right">
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal className="cursor-pointer" />
                    </PopoverTrigger>
                    <PopoverContent className="w-32">
                      <div className="flex items-center gap-2 w-fit cursor-pointer">
                        <Edit2 className="w-4" />
                        <span
                          onClick={() =>
                            navigate(`/admin/companies/${job._id}`)
                          }
                        >
                          Edit
                        </span>
                      </div>
                      <div className="flex items-center gap-2 w-fit cursor-pointer mt-2">
                        <Eye className="w-4"/>
                        <span onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}>Applicants</span>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableBody>
          ))
        )}
      </Table>
    </div>
  );
};

export default AdminJobsTable;
