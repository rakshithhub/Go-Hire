import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchQuery } from "../redux/slices/jobSlice";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchQuery(query));
    navigate("/browse");
  };

  return (
    <div className="text-center py-7">
      <span className="px-4 py-2 rounded-full bg-gray-100 text-[#f83002] font-medium">
        No. 1 Job Hunt Website
      </span>
      <h1 className="text-5xl font-bold my-5">
        Search, Apply & <br /> Get Your{" "}
        <span className="text-[#6A38C2]">Dream Jobs</span>
      </h1>
      <p className="mb-5">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Numquam,
        dolore voluptatum tenetur quia at doloremque?
      </p>

      <div className="flex w-[40%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto">
        <input
          type="text"
          placeholder="Find you'r Dream Jobs"
          className="outline-none border-none w-full"
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button className="rounded-r-full bg-[#6A38c2] cursor-pointer" onClick={() => searchJobHandler()}>
          <Search className="h-2 w-5"/>
        </Button>
      </div>
    </div>
  );
};

export default HeroSection;
