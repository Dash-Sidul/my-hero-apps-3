
import { FaArrowDown, FaRegStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const SingleApp = ({ app }) => {
  const { companyName, image, title, downloads, ratingAvg } = app;
  return (
    
    
    <Link to ={`/AppDetails/${app.id}`}>
     <div className=" shadow m-2 p-4 rounded flex flex-col flex-1 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="w-full shadow ">
                <div className="w-full">
                    <img src={image} alt="" className="w-full rounded"/>
                </div>
            </div>
            <h2 className="text-sm font-semibold mt-3">{companyName}: {title}</h2>
            <div className="flex justify-between mt-auto pt-4">
                <div className="flex gap-2 text-sm bg-yellow-50 py-2 px-3 items-center text-green-500 rounded"><FaArrowDown></FaArrowDown> <p>{downloads}</p></div>
                <div className="flex gap-2 text-sm bg-red-50 py-2 px-3 items-center text-green-500 rounded"> <FaRegStar></FaRegStar> <p>{ratingAvg}</p></div>
            </div>
        </div>
    </Link>
  );
};

export default SingleApp;
