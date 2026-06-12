import { createBrowserRouter } from "react-router";
import Root from "../assets/Pages/Root/Root";
import Error from "../assets/Pages/Error/Error";
import Home from "../assets/Pages/Home/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<Error></Error>,
    children:[
        {
            index:true,
            loader:()=>fetch('/booksData.json'),
            path:'/',
            Component:Home,
        }
    ]
  },
]);