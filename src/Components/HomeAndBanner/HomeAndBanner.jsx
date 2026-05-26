

import banner from "../../assets/hero.png";
import { SiGooglepay } from "react-icons/si";
import { Link, useLoaderData } from "react-router-dom";
import SingleApp from "../SingleApp/SingleApp";
const HomeAndBanner = () => {
  const apps = useLoaderData()
  console.log(apps);
  return (
    <div>
      <div className="w-full   md:w-8/12 mx-auto text-center">
        <h1 className="text-4xl mt-4 font-semibold mb-4">We Build <br />  <span className="bg-gradient-to-r from-blue-700 to-purple-500 bg-clip-text text-transparent cursor-pointer font-semibold">Productive</span> Apps</h1>
        <p className="text-sm text-gray-400 font-semibold">At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
        <div className="w-full md:w-6/12 mx-auto mt-4">
            <img src={banner} alt="" />
        </div>
      </div>
      <div className="bg-gradient-to-r from-blue-700 to-purple-500 py-20 text-center   ">

        <div className="md:flex justify-center mb-8 gap-4">
            <div className="text-white mb-8 md:mb-0 ">
            <p className="text-xs">Total Downloads</p>
            <h1 className="text-4xl">29.6M</h1>
            <p className="text-xs">21% more than last month</p>
        </div>
        <div className="text-white mb-8 md:mb-0 ">
            <p className="text-xs">Total Downloads</p>
            <h1 className="text-4xl">29.6M</h1>
            <p className="text-xs">21% more than last month</p>
        </div>
        <div className="text-white ">
            <p className="text-xs">Total Downloads</p>
            <h1 className="text-4xl">29.6M</h1>
            <p className="text-xs"> <small>21% more than last month</small></p>
        </div>
        </div>

        


        <div className="font-semibold text-xl ">
        <Link to="https://play.google.com/store/games?hl=en" className="mr-4"><button className="btn bg-transparent"> <SiGooglepay></SiGooglepay> Google Play</button></Link>

        <Link to="https://play.google.com/store/games?hl=en"><button className="btn bg-transparent">App Store</button></Link>
        
        
      </div>
      <h1 className="text-2xl mt-4 text-white">
        Trusted by Millions, Built for You
      </h1>

      </div>
      <div className="text-center mt-5">
        <h1 className="text-2xl font-semibold">Trending Apps</h1>
        <p className="text-sm font-semibold text-gray-500">Explore All Trending Apps on the Market developed by us</p>
      </div>
      <div className="w-11/12 mx-auto grid md:grid-cols-3 lg:grid-cols-4 gap-1">
        {
          apps.slice( 0, 8).map( app => <SingleApp key={app.id} app={app}></SingleApp>)
        }
      </div>
      <div className="text-center mt-10 mb-40">
        <Link to='/apps' className="bg-gradient-to-r from-blue-700 to-purple-500 py-2 px-4 text-white rounded text-center">Show All</Link>
      </div>
    </div>
  );
};

export default HomeAndBanner;
