import { Link } from "react-router-dom";
import { BiSolidError } from "react-icons/bi";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-sky-950 text-white">
      <h1 className="text-6xl text-red-600 font-bold mb-4 flex gap-3">
        404
        <span>
          <BiSolidError />
        </span>
      </h1>
      <h2 className="text-2xl text-red-600 mb-6">Oops! Page Not Found</h2>
      <p className="text-xl text-red-600 mb-8">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-block mt-8 bg-linear-to-r from-sky-500 to-black/70 hover:from-black/70 hover:to-sky-500 font-semibold text-white px-6 py-3 rounded-lg shadow-lg transition duration-400"
      >
        Go Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
