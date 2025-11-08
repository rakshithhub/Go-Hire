import React, { useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchQuery } from "../redux/slices/jobSlice";
import useGetAllJobs from "../Hooks/useGetAllJobs";

const categorys = [
  "Fronend Developer",
  "Backend Developer",
  "Data Anaylis",
  "Full Stack Developer",
  "Grapic Designer",
];
const CategoryCarousell = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {jobs} = useSelector(store => store.job);

  const searchJobHandler = (query) => {
    dispatch(setSearchQuery(query));
    navigate("/browse");
  };
  return (
    <div>
      <Carousel className="w-full max-w-xl mx-auto my-20">
        <CarouselContent>
          {categorys.map((job, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg-basis-1/3">
              <Button
                className="rounded-full cursor-pointer"
                variant="outline"
                onClick={() => searchJobHandler(job)}
              >
                {job}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default CategoryCarousell;
