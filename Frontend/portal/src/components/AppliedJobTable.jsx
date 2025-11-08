import React, { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "./utils/constant.js";
import { setAppliedJobByUser } from "../redux/slices/applicationSlice.js";

const AppliedJobTable = () => {
  const dispatch = useDispatch();
  const { appliedJobByUser } = useSelector((store) => store.applicants);
    console.log(appliedJobByUser);
    
  return (
    <div>
      <Table>
        <TableCaption>A List of your applied jobs</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Job Role</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {appliedJobByUser.length <= 0 ? (
            <span>No Result Found</span>
          ) : (
            appliedJobByUser.map((item, index) => (
                <TableRow key={item._id}>
                  <TableCell>{item.createdAt.split('T')[0]}</TableCell>
                  <TableCell>{item.job.title}</TableCell>
                  <TableCell>{item.job.company.name}</TableCell>
                  <TableCell className="text-right">
                    <Badge>{item.status}</Badge>
                  </TableCell>
                </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobTable;
