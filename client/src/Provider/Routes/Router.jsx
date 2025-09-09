import {
  createBrowserRouter,
} from "react-router-dom";
import Main from "../../Layout/Main";
import ErrorPage from "../../Pages/ErrorPage";
import Login from "../../Pages/Login/Login";
import SignUp from "../../Pages/SignUp/SignUp";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main/>,
    errorElement:<ErrorPage/>   
  },{
    path:'login',
    element:<Login/>
  },{
    path:'signup',
    element:<SignUp/>
  }
]);