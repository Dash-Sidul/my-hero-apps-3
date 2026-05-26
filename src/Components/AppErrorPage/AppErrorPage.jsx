
import { Link } from "react-router-dom";
import appError from "../../assets/App-Error.png";
const AppErrorPage = () => {
    return (
        <div className="text-center">
            <div className="flex justify-center items-center mb-10">
                <img src={appError} alt="" />
            </div>
            <h1 className="text-4xl font-semibold mb-4">OPPS!! APP NOT FOUND</h1>
            <p className="text-xl font-semibold mb-5 text-gray-400">The App you are requesting is not found on our system.  please try another apps</p>
            <Link to='/' className="bg-gradient-to-r from-blue-700 to-purple-500 py-2 px-4 text-white rounded font-semibold mt-5">Go Back</Link>
        </div>
    );
};

export default AppErrorPage;