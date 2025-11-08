import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useDispatch } from "react-redux";
import { setSearchQuery } from "../redux/slices/jobSlice";

const filterData = [
  {
    filterType: "Location",
    arrays: ["Delhi NCR", "Bangalor", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    arrays: ["Frontend Developer", "Backend Developer", "Full Stack Developer"],
  },
  {
    filterType: "Salary",
    arrays: ["0-40k", "42-1lakh", "1-5lakh"],
  },
];

const FilterCard = () => {
  const [selectedvalue, setSelectedvalue] = useState("");
  const dispatch = useDispatch();

  const changeHandler = (value) => {
    setSelectedvalue(value);
  };

  useEffect(() => {
    dispatch(setSearchQuery(selectedvalue));
  }, [selectedvalue]);
  return (
    <div className="w-full bg-white rounded-md">
      <h1 className="fondt-bold text-lg">Filter Jobs</h1>
      <hr className="mt-3" />

      <RadioGroup value={selectedvalue} onValueChange={changeHandler}>
        {filterData.map((data, index) => (
          <div key={index}>
            <h1 className="font-bold text-lg">{data.filterType}</h1>
            {data.arrays.map((item, idx) => {
              const itemId = `r${index}-${idx}`;
              return (
                <div className="flex items-center space-x-2 my-2" key={itemId}>
                  <RadioGroupItem value={item} id={itemId}/>
                  <Label htmlFor={itemId}>{item}</Label>
                </div>
              );
            })}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilterCard;
