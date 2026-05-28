import { useEffect, useState } from "react";
import InstalledApp from "../InstalledApp/InstalledApp";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

const Installation = () => {
  const [apps, setApps] = useState([]);
  const [sortedType, setSortType] = useState("");
  const handleUninstall = id =>{
    const remainingApps = apps.filter(app => JSON.parse(app.id )!== JSON.parse(id));
    setApps(remainingApps)
    localStorage.setItem("installed", JSON.stringify(remainingApps))
    toast.success("App Uninstalled Successfully",{
      position: "top-center"
    });
    console.log(id);
  }
  useEffect(() => {
    const storedApps = JSON.parse(localStorage.getItem("installed")) || [];
    setApps(storedApps);
  }, []);
  const sortedData = [...apps].sort((a, b) =>{
    if(sortedType === "size"){
        return b.size - a.size
    }
     if (sortedType === "downloads") {
    return b.downloads - a.downloads;
  }
   if (sortedType === "rating") {
    return b.ratingAvg - a.ratingAvg;
  }
  return 0
  });
  return (
    <div className="w-11/12 mx-auto">
      <div className="text-center mt-10">
        <h1 className="text-3xl font-semibold">Your Installed Apps</h1>
        <p className="text-lg font-semibold text-gray-500">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between mt-4">
        <h1 className="text-xl font-semibold">{apps.length} Apps Found</h1>
        <div>
          <select onChange={(e) => setSortType(e.target.value)} className="px-4 py-2 text-xs font-semibold">
            <option value="">Default</option>
            <option value="size">Sort by Size</option>
            <option value="downloads">Sort by Downloads</option>
            <option value="rating">Sort by Rating</option>
          </select>
        </div>
      </div>
      <div>
        {
            sortedData.map( app => <InstalledApp key={app.id} app={app} handleUninstall={handleUninstall} ></InstalledApp>)
        }
      </div>
      <div className="text-center mt-4">
        {
          apps.length === 0 && (
           <div>
             <h1 className="text-4xl font-semibold">No Apps Here</h1>
            <Link to="/apps" className="btn text-white mt-3 bg-gradient-to-r from-blue-700 to-purple-500 hover:opacity-90 transition cursor-pointer font-semibold">Go Apps Store</Link>
           </div>
          )
        }
      </div>
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default Installation;
