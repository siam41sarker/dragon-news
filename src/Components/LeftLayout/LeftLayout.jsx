import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";


const LeftLayout = () => {
    const [category,setCategory] = useState([]);
    useEffect(()=>{
        fetch('https://openapi.programming-hero.com/api/news/categories')
        .then(res=>res.json())
        .then(cat=>setCategory(cat.data.news_category));
    },[])
    return (
        <div>
           <h3 className="poppins font-bold text-xl text-[#403f3f]">All Category</h3>
           <div className="mt-[30px] flex flex-col items-center justify-center gap-6">
                {
                    category.map(each=><NavLink to={`/category/${each.category_id}`} className="btn w-full btn-lg h-[67px] poppins text-xl text-[#9f9f9f] font-medium" key={each.category_id}>{each.category_name}</NavLink>)
                }
           </div>
        </div>
    );
}

export default LeftLayout;