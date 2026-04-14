import { motion } from "framer-motion";
import { CgFigma } from "react-icons/cg";
import { FaGitAlt, FaJs, FaNodeJs, FaReact } from "react-icons/fa";
import { TbApi } from "react-icons/tb";
import {
  SiDart,
  SiFlutter,
  SiFirebase,
  SiSupabase,
  SiGithubactions,
  SiFastlane,
  SiGraphql,
  SiPostman,
} from "react-icons/si";
import { skills } from "../data/portfolio";

const iconMap = {
  Dart: <SiDart size={50} />,
  Flutter: <SiFlutter size={50} />,
  "React Native": <FaReact size={50} />,
  JavaScript: <FaJs size={50} />,
  Firebase: <SiFirebase size={50} />,
  Supabase: <SiSupabase size={50} />,
  BLoC: <SiFlutter size={50} />,
  "GitHub Actions": <SiGithubactions size={50} />,
  Figma: <CgFigma size={50} />,
  Git: <FaGitAlt size={50} />,
  "Node.js": <FaNodeJs size={50} />,
  Fastlane: <SiFastlane size={50} />,
  GraphQL: <SiGraphql size={50} />,
  Postman: <SiPostman size={50} />,
  Riverpod: <SiFlutter size={50} />,
  "REST APIs": <TbApi size={50} />,
};

export default function Skills() {
  return (
    <div className="mt-3 lg:mt-16" id="skills">
      <div className="px-5 lg:px-28">
        <motion.h2
          className="text-2xl lg:text-4xl text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span className="font-extrabold">Skills</span>
        </motion.h2>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 text-lg font-bold mt-7 lg:mt-16 w-full place-items-center gap-y-6 lg:gap-y-12">
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              className="bg-white border-2 hover:bg-black hover:text-white transition-all cursor-pointer border-black rounded p-3 h-36 w-36 lg:h-44 lg:w-44 flex flex-col items-center justify-center gap-5"
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                delay: skill.id * 0.1,
              }}
              viewport={{ once: true }}
            >
              {iconMap[skill.name]}
              <p>{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
