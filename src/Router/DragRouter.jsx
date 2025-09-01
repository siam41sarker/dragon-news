
import Home from "../Layout/Home";
import Error from "../Error/Error";
import { createBrowserRouter, Navigate } from "react-router-dom";
import CategoryData from "../Components/CategoryData/CategoryData";
const DragRouter =  createBrowserRouter([
    {
        path:'/',
        element:<Home></Home>,
        errorElement: <Error></Error>,
        children:[
        {
            path:'/',
            element:<Navigate to='/category/01'></Navigate>
        },
        {
            path:'/category/:id',
            element:<CategoryData></CategoryData>,
            loader:({params})=>fetch(`https://openapi.programming-hero.com/api/news/category/${params.id}`)
        }
    ]
    },
])

export default DragRouter;