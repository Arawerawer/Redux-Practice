import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-black border-b bg-background/95 backdrop-blur z-10 ">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="flex text-xl text-white font-bold font-mono tracking-wider hover:text-red-500"
            >
              counterSlice
            </Link>
            <Link
              to="/movie"
              className="flex text-xl text-white font-bold font-mono tracking-wider hover:text-red-500"
            >
              movieSlice
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
