import { personalData } from '@/utils/data/personal-data';

function Footer() {
  return (
    <footer className="relative border-t bg-[#0d1224] border-[#353951] text-white">
      <div className="mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-6 lg:py-10">
        <div className="flex justify-center -z-40">
          <div className="absolute top-0 h-[1px] w-1/2  bg-gradient-to-r from-transparent via-violet-500 to-transparent"></div>
        </div>
        <div className="flex flex-col gap-4 md:flex-row items-center justify-between">
          <p className="text-sm">
            © {new Date().getFullYear()} Satyam Kumar · Backend Engineer, {personalData.address}
          </p>
          <div className="flex items-center gap-5 text-sm uppercase">
            <a href={`mailto:${personalData.email}`} className="hover:text-[#16f2b3]">Email</a>
            <a href={personalData.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-[#16f2b3]">LinkedIn</a>
            <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#16f2b3]">GitHub</a>
            <a href={personalData.resume} download={personalData.resumeFileName} className="hover:text-[#16f2b3]">Resume</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
