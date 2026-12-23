// @flow strict
import { personalData } from "@/utils/data/personal-data";
import Link from "next/link";


function Navbar() {
  return (
    <nav className="bg-transparent">
      <div className="flex items-center justify-between py-5">
        <div className="flex flex-shrink-0 items-center">
          <Link
            href="/"
            className=" text-[#16f2b3] text-2xl sm:text-3xl font-bold">
            SATYAM KUMAR
          </Link>
        </div>

        <a className="text-sm font-semibold text-[#16f2b3] hover:text-pink-600 xl:hidden" href={personalData.resume} download={personalData.resumeFileName}>RESUME</a>

        <ul className="hidden text-sm xl:flex xl:flex-row xl:space-x-1" id="navbar-default">
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#about"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">ABOUT</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#experience"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EXPERIENCE</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#projects"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">PROJECTS</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#skills"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">SKILLS</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#education"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">EDUCATION</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/blog"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">BLOGS</div></Link>
          </li>
          <li>
            <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href="/#contact"><div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">CONTACT</div></Link>
          </li>
          <li>
            <a className="block px-4 py-2 no-underline hover:no-underline" href={personalData.resume} download={personalData.resumeFileName}><div className="text-sm text-[#16f2b3] transition-colors duration-300 hover:text-pink-600">RESUME</div></a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;