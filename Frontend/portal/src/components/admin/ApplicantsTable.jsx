import React from "react";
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
import { MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "../utils/constant";

const shortListingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.applicants);

  const statusUpdate = async (id, status) => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.post(`${APPLICATION_API_END_POINT}/status/${id}/update`, {status});

      if(res.data.success){
        console.log(res.data.message);
        
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);      
      toast.error(error.response.data.message);
    }
  }

  return (
    <div>
      <Table>
        <TableCaption>A list of your recent applied user</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>FullName</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Resume</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applicants.applications.length <= 0 ? (
            <>
              <span>No Applicants Found</span>
            </>
          ) : (
            applicants.applications.map((applicant) => {
              return (
                
                <tr key={applicant.applicant._id}>
                
                  <TableCell>{applicant.applicant.fullname}</TableCell>
                  <TableCell>{applicant.applicant.email}</TableCell>
                  <TableCell>{applicant.applicant.phoneNumber}</TableCell>
                  <TableCell>{applicant.applicant.profile.resume ? applicant.applicant.profile.resume : "NA"}</TableCell>
                  <TableCell>{applicant.createdAt.split('T')[0]}</TableCell>
                  <TableCell className="float-right">
                    <Popover>
                      <PopoverTrigger>
                        <MoreHorizontal className="cursor-pointer" />
                      </PopoverTrigger>
                      <PopoverContent className="w-32">
                        {shortListingStatus.map((item, index) => {
                          return (
                            <div
                              key={index}
                              className="flex w-fit items-center my-2 cursor-pointer"
                              onClick={() => statusUpdate(applicant._id, item)}
                            >
                              <span>{item}</span>
                            </div>
                          );
                        })}
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                </tr>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ApplicantsTable;
