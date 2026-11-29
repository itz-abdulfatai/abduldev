import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 backdrop-blur-sm bg-[#0a0a0a]/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter text-white">
          REVENUE<span className="text-[#2962FF]">ENGINE</span>.
        </div>
        <button
          onClick={() => navigate("schedule")}
          className="hidden md:block px-6 py-2 text-sm font-semibold text-white bg-white/10 rounded-full hover:bg-white/20 transition-colors"
        >
          Book Free Audit
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
