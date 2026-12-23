import { experiences } from "@/utils/data/experience";
import Image from "next/image";
import { BsPersonWorkspace } from "react-icons/bs";
import GlowCard from "../../helper/glow-card";

function Highlight({ text }) {
  const split = text.indexOf(": ");
  if (split === -1) return <li>{text}</li>;
  return (
    <li>
      <span className="font-semibold text-white">{text.slice(0, split)}:</span>
      {text.slice(split + 1)}
    </li>
  );
}

function Experience() {
  return (
    <div id="experience" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image
        src="/section.svg"
        alt=""
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
      />

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <h2 className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Experience
          </h2>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8 flex flex-col gap-6">
        {experiences.map((experience) => (
          <GlowCard key={experience.id} identifier={`experience-${experience.id}`}>
            <div className="p-3 relative">
              <Image
                src="/blur-23.svg"
                alt=""
                width={1080}
                height={200}
                className="absolute bottom-0 opacity-80"
              />
              <div className="relative flex flex-col gap-4 px-3 py-4 sm:flex-row sm:items-start sm:gap-8 lg:px-6">
                <div className="hidden text-violet-500 sm:block">
                  <BsPersonWorkspace size={36} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                    <h3 className="text-lg sm:text-xl font-medium uppercase text-white">
                      {experience.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#16f2b3]">{experience.duration}</p>
                  </div>
                  <p className="mt-1 text-base text-gray-300">
                    {experience.company}, {experience.location}
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-300 marker:text-violet-500 sm:text-base">
                    {experience.highlights.map((text) => (
                      <Highlight key={text} text={text} />
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>
    </div>
  );
}

export default Experience;
