import { useLoaderData } from "react-router-dom";
import SingleApp from "../SingleApp/SingleApp";

const Apps = () => {
  const apps = useLoaderData();
  return (
    <div className="w-11/12 mx-auto">
      <div className="text-center mt-10 mb-6">
        <h1 className="text-4xl font-semibold mb-3">Our All Applications</h1>
        <p className="text-l font-semibold text-gray-400">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold"> ({apps.length}) Apps Found</h1>
        <div>
          <input
            type="text"
            placeholder="Search apps..."
            className="w-full py-3 pl-5 pr-12 rounded-2xl border border-gray-200 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          />
        </div>
      </div>
      <div className=" grid md:grid-cols-3 lg:grid-cols-4 gap-1">
    {
        apps.map( app=> <SingleApp app={app}></SingleApp>)
    }
      </div>
    </div>
  );
};

export default Apps;
