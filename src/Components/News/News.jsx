import { FaEye, FaStar } from "react-icons/fa";
     
const News = ({ news }) => {
  const { title, author, published_date, img, thumbnail_url, details, rating, total_view } = {
    title: news.title,
    author: news.author?.name,
    published_date: news.author?.published_date,
    img: news.author?.img,
    thumbnail_url: news.thumbnail_url,
    details: news.details,
    rating: news.rating,
    total_view: news.total_view,
  };

  return (
    <div className="card bg-base-100 shadow-xl border border-gray-200">
      {/* Author Info */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <img src={img} alt={author} className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-semibold text-gray-800">{author}</p>
            <p className="text-sm text-gray-500">{published_date?.split(" ")[0]}</p>
          </div>
        </div>
        <button className="btn btn-ghost btn-sm">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
      </div>

      {/* Thumbnail */}
      <figure>
        <img src={thumbnail_url} alt={title} className="w-full" />
      </figure>

      {/* Content */}
      <div className="card-body p-4">
        <h2 className="card-title text-lg font-bold leading-tight">{title}</h2>
        <p className="text-sm text-gray-600">
          {details.length > 120 ? details.slice(0, 120) + "..." : details}
          <span className="text-primary font-semibold cursor-pointer"> Read More</span>
        </p>

        {/* Footer */}
        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-1 text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className={i < Math.round(rating?.number) ? "text-yellow-500" : "text-gray-300"} />
            ))}
            <span className="ml-2 font-medium text-gray-700">{rating?.number}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FaEye />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
}


export default News;