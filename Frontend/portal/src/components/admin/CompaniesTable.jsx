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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Edit2, MoreHorizontal } from "lucide-react";
import axios from "axios";
import { COMPANY_API_END_POINT } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { setCompanies, setCompanyByText } from "../../redux/slices/companySlice";
import { useNavigate } from "react-router-dom";

const CompaniesTable = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { companies, searchCompanyByTexts } = useSelector((store) => store.company);
  const [filterCompany, setFilterCompany] = useState(companies);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${COMPANY_API_END_POINT}/get`, {
          withCredentials: true,
        });

        if (res.data.success) {
          dispatch(setCompanies(res.data.companies));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const filteredCompany = companies.length >=0 && companies.filter((company) => {
      if(!searchCompanyByTexts) return company;

      return company?.name?.toLowerCase().includes(searchCompanyByTexts.toLowerCase())
    });

    setFilterCompany(filteredCompany);
  }, [companies, searchCompanyByTexts]);

  return (
    <div>
      <Table>
        <TableCaption>A list of your recent registered companies</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Logo</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        {filterCompany.length <= 0 ? (
          <>
            <span>No Company Found</span>
          </>
        ) : (
          filterCompany?.map((company) => (
              <TableBody key={company._id}>
                <TableCell>
                  <Avatar>
                    <AvatarImage src={company.logo || ""} />
                  </Avatar>
                </TableCell>
                <TableCell>{company.name}</TableCell>
                <TableCell>{company.createdAt.split('T')[0]}</TableCell>
                <TableCell className="text-right">
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal className="cursor-pointer" />
                    </PopoverTrigger>
                    <PopoverContent className="w-32">
                      <div className="flex items-center gap-2 w-fit cursor-pointer">
                        <Edit2 className="w-4" />
                        <span onClick={() => navigate(`/admin/companies/${company._id}`)}>Edit</span>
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

export default CompaniesTable;
