import { FaFacebook, FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-10 text-center">
        <div>
          <h2 className="text-xl font-semibold">AppStore</h2>
          <p className="">
            Discover, install, manage, and explore your favorite applications
            all in one powerful platform. Stay organized with smart app
            tracking, easy uninstall options, and a smooth user experience
            designed for fast and modern app management.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Quick Links</h2>

          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="/apps" className="hover:text-white">
                Apps
              </a>
            </li>
            <li>
              <a href="/installed" className="hover:text-white">
                Installed
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-white">
                About
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Follow Us</h2>

          <div className="flex justify-center sm:justify-center gap-5 text-2xl">
            <FaFacebook className="hover:text-blue-500 cursor-pointer" />
            <FaGithub className="hover:text-gray-400 cursor-pointer" />
            <FaTwitter className="hover:text-sky-400 cursor-pointer" />
            <FaLinkedin className="hover:text-blue-600 cursor-pointer" />
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 text-center py-4 text-sm px-4">
        © {new Date().getFullYear()} AppStore. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
