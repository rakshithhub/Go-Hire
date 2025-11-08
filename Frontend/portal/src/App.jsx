import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Login from "./components/auth/Login"
import Signup from "./components/auth/Signup"
import Home from "./components/Home";
import Layout from "./components/Layout";
import Jobs from "./components/Jobs";
import Browse from "./components/Browse";
import Profile from "./components/Profile";
import JobDescription from "./components/JobDescription.jsx";
import Company from "./components/admin/Company.jsx";
import Base from "./components/Base.jsx";
import CompanyCreate from "./components/admin/CompanyCreate.jsx";
import CompanySteup from "./components/admin/CompanySteup.jsx";
import AdminJobs from "./components/admin/AdminJobs.jsx";
import AdminCreateNewJob from "./components/admin/AdminCreateNewJob.jsx";
import Applicants from "./components/admin/Applicants.jsx";
import ProtectedRoute from "./components/admin/ProtectedRoute.jsx";

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      {
        path: '',
        element: <Base/>
      },
      {
        path: 'home',
        element: <Home/>
      },
      {
        path: 'login',
        element: <Login/>
      },
      {
        path: 'signup',
        element: <Signup/>
      },
      {
        path: 'jobs',
        element: <Jobs/>,
      },
      {
        path: 'jobs/description/:id',
        element: <JobDescription/>
      },
      {
        path: 'browse',
        element: <Browse/>
      },
      {
        path: 'profile',
        element: <Profile/>
      },
      // Admin services
      {
        path: 'admin/companies',
        element: <ProtectedRoute> <Company/> </ProtectedRoute> 
      },
      {
        path: 'admin/companies/create',
        element: <ProtectedRoute> <CompanyCreate/> </ProtectedRoute>
      },
      {
        path: 'admin/companies/:id',
        element: <ProtectedRoute> <CompanySteup/> </ProtectedRoute>
      },
      {
        path: 'admin/jobs',
        element: <ProtectedRoute> <AdminJobs/> </ProtectedRoute> 
      },
      {
        path: 'admin/jobs/create',
        element: <ProtectedRoute> <AdminCreateNewJob/> </ProtectedRoute>
      },
      {
        path: 'admin/jobs/:id/applicants',
        element: <ProtectedRoute> <Applicants/> </ProtectedRoute>
      }
    ]
  },
]);

function App() {

  return (
    <>
      <RouterProvider router={appRouter}/>
    </>
  )
}

export default App
