import { motion } from "framer-motion";
import { FaAppStoreIos, FaGooglePlay } from "react-icons/fa";
import { BsGithub } from "react-icons/bs";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <div
      className="bg-black px-5 lg:px-28 py-16 mt-16 mb-8 lg:py-32 lg:mt-32 lg:mb-16"
      id="projects"
    >
      <h2 className="text-2xl lg:text-4xl text-center text-white">
        My <span className="font-extrabold">Projects</span>
      </h2>

      <div className="lg:mt-16 mt-8 lg:space-y-16 space-y-8 lg:pb-6 pb-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className={`flex justify-between items-center flex-col ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            }`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 10,
              delay: index * 0.2,
            }}
            viewport={{ once: true }}
          >
            {project.image && (
              <div className="lg:w-[500px] w-full rounded-2xl overflow-hidden">
                <img
                  className="w-full h-full hover:scale-105 transition-all duration-500 cursor-pointer object-cover"
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />
              </div>
            )}

            <div className={`${project.image ? "lg:w-1/2" : "lg:w-full"} lg:space-y-6 space-y-4`}>
              <h2 className="font-extrabold text-white mt-5 lg:mt-0 text-3xl lg:text-5xl">
                {String(index + 1).padStart(2, "0")}
              </h2>
              <div className="flex flex-col items-start gap-3">
                <p className="font-bold text-white text-xl lg:text-3xl">
                  {project.title}
                </p>
                {project.techStack && (
                  <p className="text-xs text-zinc-400 font-medium">
                    {project.techStack}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {project.appStoreLink && (
                    <a
                      href={project.appStoreLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 hover:text-white transition-colors duration-300"
                    >
                      <FaAppStoreIos size={14} />
                      App Store
                    </a>
                  )}
                  {project.playStoreLink && (
                    <a
                      href={project.playStoreLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 hover:text-white transition-colors duration-300"
                    >
                      <FaGooglePlay size={12} />
                      Play Store
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 hover:text-white transition-colors duration-300"
                    >
                      <BsGithub size={12} />
                      GitHub
                    </a>
                  )}
                  {project.websiteLink && (
                    <a
                      href={project.websiteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 hover:text-white transition-colors duration-300"
                    >
                      Visit Website
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <p className="font-light text-sm/6 lg:text-base text-[#71717A]">
                {project.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
