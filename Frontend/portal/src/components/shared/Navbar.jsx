import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { UserRound, LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";
import { setData } from "../../redux/slices/authSlice";
import { setJob } from "../../redux/slices/jobSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((store) => store.auth);

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setData(null));
        dispatch(setJob(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };
  return (
    <div className="bg-white">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16">
        <div>
          <h1 className="text-2xl font-bold">
            Go <span className="text-[#f83002]">Hire</span>
            <p className="text-sm font-medium text-gray-900">(Your Gateway to Great Careers)</p>
          </h1>
        </div>

        <div className="flex items-center gap-5">
          <ul className="flex font-medium items-center gap-5 cursor-pointer">
            {userData && userData.role === "recruiter" ? (
              <>
                <li>
                  <NavLink to="/admin/companies">Companies</NavLink>
                </li>
                <li>
                  <NavLink to="/admin/jobs">Jobs</NavLink>
                </li>
              </>
            ) : (
              <>
                <li>
                  <NavLink to="/home">Home</NavLink>
                </li>
                <li>
                  <NavLink to="/jobs">Jobs</NavLink>
                </li>
                <li>
                  <NavLink to="/browse">Browse</NavLink>
                </li>
              </>
            )}

            {!userData ? (
              <li>
                {" "}
                <NavLink to="/login">
                  <Button variant="outline" className="cursor-pointer">
                    Login
                  </Button>{" "}
                </NavLink>
              </li>
            ) : (
              ""
            )}
            {!userData ? (
              <li>
                <NavLink to="/signup">
                  <Button className="bg-[#6A38C2] cursor-pointer">
                    SignUp
                  </Button>
                </NavLink>
              </li>
            ) : (
              ""
            )}
          </ul>

          {userData ? (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage src={userData.profile.profilePhoto} />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Avatar className="cursor-pointer">
                      <AvatarImage src={userData.profile.profilePhoto} />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <h4 className="leading-none font-medium"></h4>
                    <p className="text-muted-foreground text-sm">
                      {userData ? userData.fullname : ""}
                    </p>
                  </div>

                  <div className="grid gap-2">
                    {userData && userData.role === "student" ? (
                      <>
                        <div className="grid grid-cols-5 items-center">
                          <UserRound />
                          <Button variant="link" className="cursor-pointer">
                            <NavLink to="/profile">Profile</NavLink>
                          </Button>
                        </div>
                      </>
                    ) : (
                      <></>
                    )}

                    <div className="grid grid-cols-5 items-center">
                      <LogOut />
                      <Button
                        onClick={logoutHandler}
                        variant="link"
                        className="cursor-pointer"
                      >
                        LogOut
                      </Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
