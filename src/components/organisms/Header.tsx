import { Sun } from "lucide-react";
import GithubLogo from "../../assets/images/logo/github.webp";

function Header() {
  return (
    <header className="h-16 border-b border-gray-300 px-12 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-2">
        <div className="bg-blue-500 text-white p-2 rounded-lg w-8 items-center justify-center">
          <span className="font-bold">FL</span>
        </div>
        <span className="font-bold text-xl text-blue-500">
          Frontend Engineering Lab
        </span>
      </div>

      <div className="flex items-center justify-center gap-4">
        <span className="font-semibold text-white">Guide</span>
        <span className="font-semibold text-white">Features</span>
        {/* <span className="font-semibold">Resources</span> */}
      </div>

      {/* <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search features..."
          className="outline-none text-sm"
        />
      </div> */}

      <div className="flex items-center gap-4">
        <a
          href="https://github.com/andrebagus18"
          target="blank"
          className="w-5"
        >
          <img
            src={GithubLogo}
            alt="logoGithub"
            className="w-5 hover:text-white"
          />
        </a>
        <button type="button">
          <Sun size={20} />
        </button>
      </div>
    </header>
  );
}

export default Header;
