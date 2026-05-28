
import { FaArrowDown, FaRegStar } from "react-icons/fa";
const InstalledApp = ({app, handleUninstall}) => {
    console.log(app);
    return (
        <div className="flex justify-between items-center px-4 mt-4 shadow">
            <div className='flex gap-4'>
                <div className="w-20 ">
                    <img src={app.image} alt="" className="rounded" />
                </div>
                <div>
                    <h1 className="text-xl font-semibold">{app.companyName}: {app.title}</h1>
                    <div className="flex gap-2 mt-4">
                        <p><FaArrowDown className="text-green-600 text-2xl font-semibold"></FaArrowDown></p>
                        <p className="text-lg font-bold mr-2">{app.downloads}M</p>
                        <FaRegStar className="text-2xl text-yellow-600 "></FaRegStar>
                        <p>{app.ratingAvg}</p>
                        <p>{app.downloads} M</p>
                    </div>
                    
                </div>
            </div>
            <div>
                <button className="btn bg-green-400 text-white" onClick={ () => handleUninstall(app.id)} >UnInstall</button>
            </div>
            

        </div>
    );
};

export default InstalledApp;