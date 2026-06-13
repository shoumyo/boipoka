import { createBrowserRouter } from "react-router";
import Root from "../assets/Pages/Root/Root";
import Error from "../assets/Pages/Error/Error";
import Home from "../assets/Pages/Home/Home";
import About from "../assets/Pages/About/About";
import BookDetails from "../Components/BookDetails/BookDetails";
import ReadList from "../assets/Pages/ReadList/ReadList";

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
        },
        {
         path:'/about',
         Component:About 
        },
        {
          path:'/bookDetails/:id',
          loader:()=>fetch('/booksData.json'),
          Component:BookDetails,
        },
        {
          path:'/readList',
          loader:()=>fetch('/booksData.json'),
          Component:ReadList,
        }
    ]
  },
]);