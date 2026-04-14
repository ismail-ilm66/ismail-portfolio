import { motion } from "framer-motion";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <div className="px-5 lg:px-28 mt-16 lg:mt-32" id="experience">
      <motion.h2
        className="text-2xl lg:text-4xl text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        My <span className="font-extrabold">Experience</span>
      </motion.h2>

      <div className="relative mt-8 lg:mt-16">
        {/* Vertical timeline line */}
        <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-[2px] bg-black lg:-translate-x-[1px]" />

        {experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            className={`relative flex flex-col lg:flex-row mb-12 last:mb-0 ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            }`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 12,
              delay: index * 0.2,
            }}
            viewport={{ once: true }}
          >
            {/* Timeline dot */}
            <div className="absolute left-4 lg:left-1/2 w-4 h-4 bg-black rounded-full border-4 border-white -translate-x-[7px] lg:-translate-x-[8px] top-1" />

            {/* Content card */}
            <div
              className={`ml-10 lg:ml-0 lg:w-[45%] ${
                index % 2 === 0 ? "lg:pr-12" : "lg:pl-12 lg:ml-auto"
              }`}
            >
              <div className="border-2 border-black rounded p-5 bg-white hover:bg-black hover:text-white transition-all group">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                  <h3 className="font-bold text-lg">{exp.role}</h3>
                  <span className="text-sm text-[#71717A] group-hover:text-[#a1a1aa] whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm text-[#71717A] group-hover:text-[#a1a1aa] mt-1">
                  {exp.company} &middot; {exp.location}
                </p>
                <ul className="mt-3 space-y-2">
                  {exp.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="text-sm text-[#71717A] group-hover:text-[#a1a1aa] leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-1.5 before:h-1.5 before:bg-black before:group-hover:bg-white before:rounded-full"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
