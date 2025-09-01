import { useLoaderData } from "react-router";
import News from "../News/News";
const CategoryData = () => {
    const { news } = useLoaderData();
    console.log(news);
    return (
        <div>
            <h3 className="text-[#403f3f] poppins">Dragon News Home</h3>
            {
                news.map(eachNews=><News key={eachNews._id} news={eachNews}></News>)
            }
        </div>
    );
}

export default CategoryData;