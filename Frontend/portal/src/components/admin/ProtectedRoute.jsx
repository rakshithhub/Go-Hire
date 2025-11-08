import { useEffect } from "react";
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({children}) => {
    const {userData} = useSelector(store => store.auth);    
    const navigate = useNavigate();

    useEffect(() => {
        if(userData === null || userData.role !== 'recruiter'){
            navigate("/home")
        } 
    }, []);

    return(
        <>
            {children}
        </>
    )
};

export default ProtectedRoute;