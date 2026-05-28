import { useState } from "react";
import { AiFillLike } from "react-icons/ai";
import { FaArrowDown, FaRegStar } from "react-icons/fa";
import { useLoaderData, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Bar, BarChart, Tooltip, XAxis, YAxis } from "recharts";

const AppDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [install, setInstall] = useState(false);
  const handleInstall = () => {
    setInstall(true);

    toast.success("Successfully Installed", {
      position: "top-center",
    });
    const installedApps = JSON.parse(localStorage.getItem("installed")) || []
    installedApps.push(app)
    localStorage.setItem("installed", JSON.stringify(installedApps))
  };

  const app = data.find((app) => app.id == id);
  const {
    image,
    title,
    companyName,
    description,
    reviews,
    ratingAvg,
    downloads,
    ratings,
  } = app;

  return (
    <div className="w-11/12 mx-auto">
      <div className="md:flex gap-10 mt-10 ">
        <div className="img-container">
          <img src={image} alt="" className="rounded" />
        </div>
        {/* review details */}
        <div className="md:w-3/4">
          {/* company name and title */}
          <h1 className="text-4xl font-semibold mb-4">
            {companyName}:{title}
          </h1>
          <p className="text-lg font-semibold text-gray-500 mb-4">
            Developed By: <span className="text-purple-600">{companyName}</span>
          </p>
          <div className="divider "></div>

          {/* information section */}
          <div className="flex gap-4">
            <div>
              <FaArrowDown className="text-green-600 text-2xl font-semibold"></FaArrowDown>
              <h1 className="my-4 text-sm font-semibold">Downloads</h1>
              <p className="text-lg font-bold">{downloads}M</p>
            </div>
            <div>
              <FaRegStar className="text-2xl text-yellow-600 "></FaRegStar>
              <h1 className="my-4 text-sm font-semibold">Average Ratings</h1>
              <p className="text-lg font-bold">{ratingAvg}</p>
            </div>
            <div>
              <AiFillLike className="text-2xl text-blue-500"></AiFillLike>
              <h1 className="my-4 text-sm font-semibold">Total Review</h1>
              <p className="text-lg font-bold">{reviews}</p>
            </div>
          </div>
          <button
            onClick={handleInstall}
            disabled={install}
            className={`bg-emerald-400 text-2xl disabled  font-semibold text-white btn ${install === true && "disable bg-emerald-700"}`}
          >
            {install ? "Installed" : "Install "}
          </button>
        </div>
      </div>
      <div className="divider"></div>
      <div>
        <BarChart width={400} height={400} data={ratings}>
          <XAxis dataKey="name"></XAxis>
          <YAxis stroke="green"></YAxis>
          <Bar dataKey="count" fill="green" />
          <Tooltip></Tooltip>
        </BarChart>
      </div>
      <div>
        <p>{description}</p>
      </div>
      {/* <div>
        {install == true && <div> toast.success("SuccessFully Installed")</div>}
      </div> */}
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default AppDetails;
